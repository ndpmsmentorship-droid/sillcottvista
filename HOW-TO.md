# Sillcott Vista website: how to use it

The whole site is three things:

- `index.html`: the page itself. You never need to edit it.
- `products.js`: your product list. **This is the only file you edit.**
- `images/`: your photos and logo.

---

## 1. Logo
The website uses the vintage logo `images/logo-vintage.png` (header) and `images/favicon.png` (browser tab icon).
Logo files you can use anywhere (no background, high resolution) are in `logo-design/`:
- `sillcott-vista-logo-transparent.png`: for light backgrounds
- `sillcott-vista-logo-transparent-for-dark-backgrounds.png`: for dark backgrounds
The original Facebook logo is kept as `images/logo.jpg`.

## 2. Add a product
1. Save the photo into the `images` folder. Use a short name with no spaces, like `peacock-painting.jpg`.
   Instagram photos: open the post on your phone and save it, or use your original file.
2. Open `products.js`, copy one block from `{` to `},` and paste it at the top of the list.
3. Change the details:

```js
  {
    name: "Peacock in Blue",
    category: "Art",            // Art, Crochet, Photographs, Sarees or Handmade
    price: 2500,                // in rupees, numbers only
    description: "Acrylic on canvas, 16 x 20 in.",
    image: "images/peacock-painting.jpg",
    paymentLink: "https://rzp.io/l/xxxxxx",
    sold: false
  },
```

4. Save the file and upload it (see step 5).
   - To mark a piece as sold, change `sold: false` to `sold: true`.
   - To remove a piece, delete its block.

## 3. Set up payments (Razorpay)
1. Sign up at https://razorpay.com. You'll need your PAN, a bank account and a business or website URL (use sillcottvista.com).
   Individuals and sole proprietors can sign up.
2. Once you're activated: **Payment Links → Create Payment Link**. Enter the product name and amount, and tick the option to ask for the customer's name, phone and address.
3. Copy the link (for example `https://rzp.io/l/abc123`) into that product's `paymentLink`.
4. Buyers can pay with UPI, cards, net banking or wallets. Razorpay emails you after each payment, and the money reaches your bank account in about 2 working days. Razorpay charges around 2% per payment.

Until Razorpay is approved, leave `paymentLink: ""` empty. Buyers will then see an **"Enquire to buy"** button that opens WhatsApp, email or Instagram.

## 4. Your contact details
At the bottom of `products.js`, fill in `SHOP`: your WhatsApp number, email, Facebook page link and Photography by Subha link.
Anything you leave empty is hidden on the site.

## 5. Put it online with your domain (free)
**Netlify is the easiest option:**
1. Go to https://app.netlify.com/drop and drag the whole `sillcottvista` folder onto the page. Your site is now live on a temporary address.
2. Sign up (free) so you keep the site. Then go to **Domain management → Add a domain** and enter `sillcottvista.com`.
3. Netlify shows you DNS records. Add them where you bought the domain (GoDaddy, Hostinger and so on). HTTPS turns on automatically.
4. **To update later:** open the site in Netlify, go to **Deploys**, and drag the folder in again.

## 6. Preview on your computer
Double-click `index.html` and it opens in your browser.
