import cv2, numpy as np, sys
src, out, dbg = sys.argv[1], sys.argv[2], sys.argv[3]
img = cv2.imread(src); H, W = img.shape[:2]
k = 800 / max(H, W); sm = cv2.resize(img, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
h0, w0 = sm.shape[:2]
gray = cv2.cvtColor(sm, cv2.COLOR_BGR2GRAY)
hsv = cv2.cvtColor(sm, cv2.COLOR_BGR2HSV)

def order(p):
    s = p.sum(1); d = np.diff(p,1).ravel()
    return np.array([p[np.argmin(s)], p[np.argmin(d)], p[np.argmax(s)], p[np.argmax(d)]], np.float32)

def quad_from_mask(m):
    cnts,_ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cnts: return None, 0
    c = max(cnts, key=cv2.contourArea); hull = cv2.convexHull(c); peri = cv2.arcLength(hull, True)
    for e in np.linspace(0.01, 0.12, 50):
        a = cv2.approxPolyDP(hull, e*peri, True)
        if len(a) == 4: return order(a.reshape(4,2).astype(np.float32)), cv2.contourArea(c)
    return order(cv2.boxPoints(cv2.minAreaRect(hull)).astype(np.float32)), cv2.contourArea(c)

def score(q, area):
    if q is None: return -1
    qa = cv2.contourArea(q)
    if qa < 0.12*h0*w0 or qa > 0.92*h0*w0: return -1
    # paper should be bright & low-sat inside; reject quads touching frame on 3+ sides
    m = np.zeros(gray.shape, np.uint8); cv2.fillConvexPoly(m, q.astype(np.int32), 255)
    inside = hsv[m > 0]; bright = np.median(inside[:,2]); sat = np.median(inside[:,1])
    ring = cv2.dilate(m, np.ones((31,31),np.uint8)) - m
    outside = np.median(hsv[ring > 0][:,2]) if ring.any() else 255
    touch = sum([q[:,0].min() < 4, q[:,1].min() < 4, q[:,0].max() > w0-5, q[:,1].max() > h0-5])
    return (bright - outside) + (60 - sat) - 40*max(0, touch-1) + 0.0*area

# focus map: paper (in focus) vs background (blurred bokeh)
k2 = 1400 / max(H, W); md = cv2.resize(img, None, fx=k2, fy=k2, interpolation=cv2.INTER_AREA)
g2 = cv2.cvtColor(md, cv2.COLOR_BGR2GRAY).astype(np.float32)
foc = cv2.blur(np.abs(cv2.Laplacian(g2, cv2.CV_32F, ksize=3)), (25,25))
foc = cv2.resize(foc, (w0, h0), interpolation=cv2.INTER_AREA)

def line_from(pts):
    vx, vy, x0, y0 = cv2.fitLine(pts.astype(np.float32), cv2.DIST_HUBER, 0, 0.01, 0.01).ravel()
    return np.array([vx, vy]), np.array([x0, y0])

def ransac_line(pts, it=300, tol=3.0):
    best_in = None; rng = np.random.default_rng(0)
    if len(pts) < 10: return line_from(pts)
    for _ in range(it):
        i, j = rng.choice(len(pts), 2, replace=False)
        p, q_ = pts[i], pts[j]; d = q_ - p; n = np.linalg.norm(d)
        if n < 20: continue
        nrm = np.array([-d[1], d[0]]) / n
        inl = np.abs((pts - p) @ nrm) < tol
        if best_in is None or inl.sum() > best_in.sum(): best_in = inl
    return line_from(pts[best_in])

def intersect(l1, l2):
    (d1, p1), (d2, p2) = l1, l2
    A = np.array([d1, -d2]).T
    t = np.linalg.solve(A, p2 - p1)
    return p1 + t[0]*d1

vch = cv2.GaussianBlur(hsv[...,2].astype(np.float32), (5,5), 0)
skin_s = ((hsv[...,0] <= 20) & (hsv[...,1] > 60) & (hsv[...,1] < 190)).astype(np.uint8)
def edge_support(q):
    # contrast across each side: inside should be brighter than outside
    cen = q.mean(0); sc = []
    for i in range(4):
        p, r = q[i], q[(i+1)%4]; d = r - p; L = np.linalg.norm(d)
        if L < 40: return -1e9
        nrm = np.array([-d[1], d[0]])/L
        if np.dot(cen - (p+r)/2, nrm) < 0: nrm = -nrm   # point inward
        ts = np.linspace(0.08, 0.92, 60); pts = p + np.outer(ts, d)
        ins = pts + nrm*6; out = pts - nrm*6
        def samp(P):
            x = np.clip(P[:,0], 0, w0-1).astype(int); y = np.clip(P[:,1], 0, h0-1).astype(int)
            return vch[y, x], ((P[:,0] < 0) | (P[:,0] > w0-1) | (P[:,1] < 0) | (P[:,1] > h0-1))
        vi, oi = samp(ins); vo, oo = samp(out)
        c = vi - vo; c[oo] = 25  # side beyond the photo edge: neutral-positive
        c[oi] = -60
        sc.append(np.percentile(c, 40))
    return float(np.mean(sc) + 0.5*min(sc))

def refine(m, q0):
    cnts,_ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cnts, key=cv2.contourArea); pts = c.reshape(-1,2).astype(np.float32)
    dists = []
    for i in range(4):
        p, r = q0[i], q0[(i+1)%4]; d = r - p; n = np.linalg.norm(d) + 1e-6
        nrm = np.array([-d[1], d[0]]) / n
        t = ((pts - p) @ d) / (n*n)
        dists.append(np.abs((pts - p) @ nrm) + 1000*((t < -0.05) | (t > 1.05)))
    side = np.argmin(np.array(dists), 0)
    lines = [ransac_line(pts[side == i]) for i in range(4)]
    return order(np.array([intersect(lines[(i-1)%4], lines[i]) for i in range(4)], np.float32))

masks = []
for t in range(120, 250, 10):
    for useskin in (False, True):
        m = (vch > t) & (hsv[...,1] < 90)
        if useskin: m &= ~(cv2.dilate(skin_s, np.ones((7,7),np.uint8)) > 0)
        masks.append(m.astype(np.uint8)*255)
for pct in (40, 50, 60, 70):
    masks.append(((foc > np.percentile(foc, pct)) & (vch > 100)).astype(np.uint8)*255)
best, bq = -1e9, None
for m in masks:
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((7,7),np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((21,21),np.uint8))
    if m.mean() < 255*0.08: continue
    q0, _ = quad_from_mask(m)
    if q0 is None: continue
    for q in (q0,):
        cand_qs = [q]
        try: cand_qs.append(refine(m, q))
        except Exception: pass
        for qq in cand_qs:
            if qq is None or not np.isfinite(qq).all(): continue
            if not cv2.isContourConvex(qq.astype(np.int32)): continue
            area = cv2.contourArea(qq)/(h0*w0)
            if area < 0.1 or area > 0.97: continue
            # aspect sanity (paper sheets ~0.6..1.0 short/long)
            ww = (np.linalg.norm(qq[0]-qq[1]) + np.linalg.norm(qq[3]-qq[2]))/2
            hh = (np.linalg.norm(qq[0]-qq[3]) + np.linalg.norm(qq[1]-qq[2]))/2
            r = min(ww,hh)/max(ww,hh)
            if r < 0.55: continue
            sc = edge_support(qq) + 15*area
            if sc > best: best, bq = sc, qq
if bq is None:
    bq = np.float32([[0,0],[w0-1,0],[w0-1,h0-1],[0,h0-1]])
if len(sys.argv) > 4:
    bq = order(np.array(sys.argv[4].split(','), np.float32).reshape(4,2))
q = bq / k
cen = q.mean(0); q = cen + (q - cen) * 0.965
w = int(max(np.linalg.norm(q[0]-q[1]), np.linalg.norm(q[3]-q[2])))
h = int(max(np.linalg.norm(q[0]-q[3]), np.linalg.norm(q[1]-q[2])))
M = cv2.getPerspectiveTransform(q.astype(np.float32), np.float32([[0,0],[w,0],[w,h],[0,h]]))
warp = cv2.warpPerspective(img, M, (w,h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)

# fingers: skin hue, touching border
hsv2 = cv2.cvtColor(warp, cv2.COLOR_BGR2HSV)
skin = ((hsv2[...,0] <= 19) & (hsv2[...,1] > 70) & (hsv2[...,1] < 175) & (hsv2[...,2] > 50) & (hsv2[...,2] < 235)).astype(np.uint8)*255
skin = cv2.morphologyEx(skin, cv2.MORPH_CLOSE, np.ones((15,15),np.uint8))
n, lbl, st, _ = cv2.connectedComponentsWithStats(skin)
fm = np.zeros(skin.shape, np.uint8)
for i in range(1, n):
    x,y,ww,hh,a = st[i]
    if 0.002*w*h < a < 0.08*w*h and (x <= 5 or y <= 5 or x+ww >= w-5 or y+hh >= h-5):
        fm[lbl == i] = 255
fm = cv2.dilate(fm, np.ones((31,31),np.uint8))

# lighting: estimate paper colour with a large max-filter (ignores ink), then divide
s4 = cv2.resize(warp, (w//4, h//4), interpolation=cv2.INTER_AREA)
bg = cv2.dilate(s4, np.ones((61,61),np.uint8)); bg = cv2.GaussianBlur(bg, (0,0), 25)
bg = cv2.resize(bg, (w,h), interpolation=cv2.INTER_CUBIC).astype(np.float32)
flat = np.clip(warp.astype(np.float32) / np.maximum(bg, 1) * 245, 0, 255)
# keep blacks rich: gentle contrast curve
flat = np.clip((flat/255.0)**1.15*255, 0, 255).astype(np.uint8)
if fm.any():
    sc_ = 0.25; fs = cv2.resize(flat, None, fx=sc_, fy=sc_, interpolation=cv2.INTER_AREA)
    ms = cv2.resize(fm, (fs.shape[1], fs.shape[0]), interpolation=cv2.INTER_NEAREST)
    fill = cv2.inpaint(fs, ms, 15, cv2.INPAINT_TELEA)
    fill = cv2.GaussianBlur(fill, (0,0), 6)
    fill = cv2.resize(fill, (w,h), interpolation=cv2.INTER_CUBIC)
    alpha = (cv2.GaussianBlur(fm, (0,0), 12).astype(np.float32)/255)[...,None]
    grain = np.random.default_rng(1).normal(0, 2.0, flat.shape).astype(np.float32)
    flat = np.clip(flat*(1-alpha) + (fill+grain)*alpha, 0, 255).astype(np.uint8)
cv2.imwrite(out, flat, [cv2.IMWRITE_JPEG_QUALITY, 92])
d = img.copy(); cv2.polylines(d, [q.astype(np.int32)], True, (0,0,255), 10)
cv2.imwrite(dbg, cv2.resize(d, None, fx=0.2, fy=0.2))
print(src.split('/')[-1], f'{w}x{h} ratio {h/w:.3f} score {best:.0f} fingers {int((fm>0).mean()*100)}%')
