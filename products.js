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
    name: "Sunflower Mandala & Butterfly",
    category: "Art",
    price: 250,
    description: "A half sunflower mandala that becomes a yellow-and-black butterfly with fresh green leaves. Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-01.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Bal Hanuman",
    category: "Art",
    price: 250,
    description: "A gentle line drawing of baby Hanuman, seated with flowers and his curling tail. Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-02.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Sun & Moon Mandala",
    category: "Art",
    price: 250,
    description: "One face, two halves: a radiant sun meeting an intricate mandala moon. Ink on card. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-03.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Hello, Little Chick",
    category: "Art",
    price: 250,
    description: "A soft pencil sketch of a baby chick peeping out of its eggshell, with a tiny heart. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-04.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Bubbly Fish",
    category: "Art",
    price: 250,
    description: "A cheerful round fish blowing bubbles, softly shaded in pencil. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-05.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Cosy Bears at the Window",
    category: "Art",
    price: 250,
    description: "Two teddy bears share warm drinks in a vine-covered window frame. Pencil on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-06.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Mandala Elephant with Lotus",
    category: "Art",
    price: 250,
    description: "A patterned elephant holding a lotus in its trunk, drawn in detailed ink on textured paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-07.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Auspicious Footprints Mandala",
    category: "Art",
    price: 250,
    description: "Bright red footprints framed by a flowing half mandala. Watercolour and ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-08.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Shiva on Kailash",
    category: "Art",
    price: 250,
    description: "Baby Shiva with his damru and crescent moon, sitting on blue mountains before a golden sun. Watercolour and ink. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-09.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Zentangle Bird in the Sun",
    category: "Art",
    price: 250,
    description: "A patterned bird perched on a leafy branch against a yellow sun. Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-10.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Domes & Minarets",
    category: "Art",
    price: 250,
    description: "Tall minarets and domes drawn in fine pen hatching, inspired by Indian architecture. Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-11.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Sunset by the Sea",
    category: "Art",
    price: 250,
    description: "A girl sits under a tree watching the sun set over the sea, with birds in flight. Pencil drawing in a circle. Original, hand-drawn, signed and dated by the artist.",
    image: "images/art/art-12.jpg",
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
