/* =====================================================================
   SILLCOTT VISTA — YOUR PRODUCT LIST
   ---------------------------------------------------------------------
   TO ADD A PRODUCT:
     1. Put the photo in the "images" folder (e.g. images/blue-saree.jpg)
     2. Copy one block below (from {  to  },) and paste it at the top
     3. Change the details. Save. Upload. Done.

   category must be one of:
     "Art", "Crochet", "Photographs", "Sarees", "Handmade"

   paymentLink: create a Payment Link in your Razorpay dashboard
     (Payment Links → Create → enter amount & product name) and paste
     the link here, e.g. "https://rzp.io/l/abc123".
     Leave it "" and buyers will see "Enquire to buy" instead.

   sold: true  → shows a "Sold" badge and hides the Buy button.
   ===================================================================== */

const PRODUCTS = [
  {
    name: "Sample Painting — replace me",
    category: "Art",
    price: 1500,
    description: "Acrylic on canvas, 12 x 16 in. One of a kind, signed by the artist.",
    image: "images/sample-art.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Sample Crochet Bag — replace me",
    category: "Crochet",
    price: 850,
    description: "Hand-crocheted cotton tote with lining. Made to order in 7 days.",
    image: "images/sample-crochet.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Sample Photo Print — replace me",
    category: "Photographs",
    price: 600,
    description: "A4 matte print of an original photograph. Ships rolled in a tube.",
    image: "images/sample-photo.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Sample Saree — replace me",
    category: "Sarees",
    price: 3200,
    description: "Hand-painted cotton saree with blouse piece. 5.5 m.",
    image: "images/sample-saree.jpg",
    paymentLink: "",
    sold: false
  }
];

/* Your shop details — edit once */
const SHOP = {
  whatsapp: "",          // e.g. "919876543210" (country code, no + or spaces)
  email: "",             // e.g. "hello@sillcottvista.com"
  instagram: "https://www.instagram.com/palettebysubha/",
  photography: "",       // link to your photographybysubha page
  facebook: ""           // link to the Sillcott Vista Facebook page
};
