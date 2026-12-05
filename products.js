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
    image: "images/postcards/pc-01.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Bal Hanuman",
    category: "Art",
    price: 250,
    description: "A gentle line drawing of baby Hanuman, seated with flowers and his curling tail. Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-02.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Sun & Moon Mandala",
    category: "Art",
    price: 250,
    description: "One face, two halves: a radiant sun meeting an intricate mandala moon. Ink on card. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-03.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Hello, Little Chick",
    category: "Art",
    price: 250,
    description: "A soft pencil sketch of a baby chick peeping out of its eggshell, with a tiny heart. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-04.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Bubbly Fish",
    category: "Art",
    price: 250,
    description: "A cheerful round fish blowing bubbles, softly shaded in pencil. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-05.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Cosy Bears at the Window",
    category: "Art",
    price: 250,
    description: "Two teddy bears share warm drinks in a vine-covered window frame. Pencil on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-06.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Mandala Elephant with Lotus",
    category: "Art",
    price: 250,
    description: "A patterned elephant holding a lotus in its trunk, drawn in detailed ink on textured paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-07.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Auspicious Footprints Mandala",
    category: "Art",
    price: 250,
    description: "Bright red footprints framed by a flowing half mandala. Watercolour and ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-08.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Shiva on Kailash",
    category: "Art",
    price: 250,
    description: "Baby Shiva with his damru and crescent moon, sitting on blue mountains before a golden sun. Watercolour and ink. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-09.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Zentangle Bird in the Sun",
    category: "Art",
    price: 250,
    description: "A patterned bird perched on a leafy branch against a yellow sun. Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-10.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Domes & Minarets",
    category: "Art",
    price: 250,
    description: "Tall minarets and domes drawn in fine pen hatching, inspired by Indian architecture. Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-11.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Sunset by the Sea",
    category: "Art",
    price: 250,
    description: "A girl sits under a tree watching the sun set over the sea, with birds in flight. Pencil drawing in a circle. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-12.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Krishna on a Lotus",
    category: "Art",
    price: 250,
    description: "“A heart full of mischief, a soul full of blessings.” Pencil and ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-13.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Shri Krishna Flute Mandala",
    category: "Art",
    price: 250,
    description: "“His flute may be silent, but its melody echoes in every heart.” Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-14.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little One on a Swing",
    category: "Art",
    price: 250,
    description: "“Swinging through little moments, collecting memories that last forever.” Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-15.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "A Little Hand, A Precious Life",
    category: "Art",
    price: 250,
    description: "“A little hand, a precious life, and a heart full of endless love.” Pencil and ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-16.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Wings to Fly",
    category: "Art",
    price: 250,
    description: "“May your wings never forget how to fly, no matter how many times life brings you down.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-17.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Shri Ganeshaya Namah Mandala",
    category: "Art",
    price: 250,
    description: "“श्री गणेशाय नमः — May every new beginning be blessed.” Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-18.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Dreamer",
    category: "Art",
    price: 250,
    description: "Little hands, big dreams, and a heart full of wonder. Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-19.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Mahadev Beneath the Crescent Moon",
    category: "Art",
    price: 250,
    description: "“Beneath the crescent moon, the universe whispers one name — Mahadev.” Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-20.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Lotus & Diya Mandala",
    category: "Art",
    price: 250,
    description: "“Bloom like a lotus, shine like a diya, and let your soul radiate light.” Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-21.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Shiva on the Crescent Moon",
    category: "Art",
    price: 250,
    description: "“Seated on the crescent moon, carrying the universe in his smile.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-22.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Blooming Zentangle Flower",
    category: "Art",
    price: 250,
    description: "“Let your soul bloom in patterns no one else can replicate.” Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-23.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "A Heart Full of Devotion",
    category: "Art",
    price: 250,
    description: "“A heart full of devotion, hands full of prayers, and a soul wrapped in divine grace.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-24.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Birdhouse Garden",
    category: "Art",
    price: 250,
    description: "“A little home, a cheerful song, and a garden full of dreams.” Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-25.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "A Little Grace",
    category: "Art",
    price: 250,
    description: "“A little grace, a little mystery, and a whole lot of elegance.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-26.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Halloween Moonlight",
    category: "Art",
    price: 250,
    description: "“Between the moonlight and falling leaves, a little Halloween magic lives.” Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-27.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Krishna Mandala",
    category: "Art",
    price: 250,
    description: "“In every breath, a little Krishna; in every moment, a little magic.” Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-28.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Candle in Bloom",
    category: "Art",
    price: 250,
    description: "“Let your light bloom, even in the quietest corners of life.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-29.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Family",
    category: "Art",
    price: 250,
    description: "“Family isn’t just a word; it’s the love that holds us together.” Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-30.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Grace in Every Stroke",
    category: "Art",
    price: 250,
    description: "“Grace in every stroke. Blessings in every line.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-31.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Flowers & Daydreams",
    category: "Art",
    price: 250,
    description: "“Somewhere between flowers and daydreams.” Watercolour and pencil on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-32.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Infinity of Shiva",
    category: "Art",
    price: 250,
    description: "“In the infinity of the universe, Shiva is the eternal truth.” Pencil and ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-33.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Lotus Over Water",
    category: "Art",
    price: 250,
    description: "“Life flows like water, and beauty blooms in its own time.” Watercolour and ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-34.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Butterflies in My Hand",
    category: "Art",
    price: 250,
    description: "“Even the smallest wings carry the biggest dreams.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-35.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "A Little Magic",
    category: "Art",
    price: 250,
    description: "“A little magic, drawn in silence.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-36.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Happy Dussehra",
    category: "Art",
    price: 250,
    description: "“Burn the negativity. Keep the faith. Choose the light.” Colour pencil and ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-37.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Pumpkin Cottage",
    category: "Art",
    price: 250,
    description: "“A little pumpkin house, a little autumn magic, a whole lot of wonder.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-38.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Calla Lily in the Shadows",
    category: "Art",
    price: 250,
    description: "“Not every bloom needs sunshine; some find their beauty in the shadows.” Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-39.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Colours of Nature",
    category: "Art",
    price: 250,
    description: "“Somewhere between the colors of nature and the silence of the soul, art finds its home.” Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-40.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Some Hugs Feel Like Home",
    category: "Art",
    price: 250,
    description: "“Some hugs feel like home.” Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-41.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Where Magic Begins",
    category: "Art",
    price: 250,
    description: "“Somewhere between reality and imagination, magic begins.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-42.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Create Memories",
    category: "Art",
    price: 250,
    description: "Create memories… They stay forever… Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-43.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Mushroom Magic",
    category: "Art",
    price: 250,
    description: "“A little bit of magic, a touch of nature, and a whole lot of imagination.” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-44.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Castle Under the Moon",
    category: "Art",
    price: 250,
    description: "Everything is precious… Every moment is precious… Life is beautiful…. Today and forever… Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-45.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Bunny with a Bow",
    category: "Art",
    price: 250,
    description: "A little piece of art, a little piece of childhood, and a whole lot of heart. Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-46.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Happy Little Bird",
    category: "Art",
    price: 250,
    description: "This little bird is always happily flying… Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-47.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Stacked Teacups",
    category: "Art",
    price: 250,
    description: "“Like cups of tea, life is beautiful when different stories, colours, and little imperfections come together to create something extraordinary. ” Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-48.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Sunflower Mandala",
    category: "Art",
    price: 250,
    description: "“Bloom with grace, shine with light, and grow through everything.” Ink and colour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-49.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Strawberry Sweet",
    category: "Art",
    price: 250,
    description: "Strawberry sweet… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-50.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Radha Calligraphy",
    category: "Art",
    price: 250,
    description: "Radha…. Bas Radha… Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-51.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Fawn",
    category: "Art",
    price: 250,
    description: "The little Bambi… You are the cutie…. Eyes so beautiful… Smile so innocent… The little Bambi… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-52.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Jai Veer Hanuman",
    category: "Art",
    price: 250,
    description: "Jai Shree Ram… Jai Veer Hanuman… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-53.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Lagan",
    category: "Art",
    price: 250,
    description: "Lagan tumse laga baithi… Jo bhi hoga dekha jaayega… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-55.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Pyaar Hua Chupke Se",
    category: "Art",
    price: 250,
    description: "Pyaar hua chuke se… Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-56.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Ek Titli",
    category: "Art",
    price: 250,
    description: "Ek titli… Kaha udh chali… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-57.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Books & Blossoms",
    category: "Art",
    price: 250,
    description: "Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-58.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Fragrant Blooms",
    category: "Art",
    price: 250,
    description: "Inke mehekne main milta hai ek ajeeb sa sukoon… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-59.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Har Har Mahadev",
    category: "Art",
    price: 250,
    description: "Har har Mahadev… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-60.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Hanuman Ji Sada Sahaye",
    category: "Art",
    price: 250,
    description: "Hanuman ji Sada sahaye… Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-61.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Ganpati Bappa Morya",
    category: "Art",
    price: 250,
    description: "Ganpati Bappa Mourya… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-62.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Monkey",
    category: "Art",
    price: 250,
    description: "Our best version… Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-63.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Lotus Journey",
    category: "Art",
    price: 250,
    description: "The journey may be muddy, but the bloom is always worth it… Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-64.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Handle with Care",
    category: "Art",
    price: 250,
    description: "Every heart has a story that no other can even know or understand or feel!!! Your’s belongs to you and is precious… Always handle with care and all the love you have for yourself… Pencil sketch on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-65.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Her Journey",
    category: "Art",
    price: 250,
    description: "In moments like these, she is who she is… A journey she is traveling with everything that is hers. Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-66.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Bappa Has Come Home",
    category: "Art",
    price: 250,
    description: "Ganpati Bappa Morya! With little footsteps, big smiles, and hearts full of devotion, Bappa has come home to fill our lives with love and blessings. May His presence bring peace, happiness, and prosperity to every home. Welcome home, Bappa! Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-67.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Bappa's Grace",
    category: "Art",
    price: 250,
    description: "Forever grateful for Bappa’s grace… Watercolour and ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-68.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Making Memories",
    category: "Art",
    price: 250,
    description: "Making memories, one moment at a time… Watercolour on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-69.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Kanha",
    category: "Art",
    price: 250,
    description: "A little Kanha, a heart full of love!!! Pencil and colour, sketchbook page. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-70.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Little Ladybug",
    category: "Art",
    price: 250,
    description: "Moments like these just make me smile… These Little joys make my life beautiful… Pencil, sketchbook page. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-71.jpg",
    paymentLink: "",
    sold: false
  },
  {
    name: "Kanha's Flute",
    category: "Art",
    price: 250,
    description: "Zindagi haiii… Achhi hai… Badiyaa hai… Hassso Jeeyo Muskurao… Kya pata kal ho na ho… Ink on paper. Original, hand-drawn, signed and dated by the artist.",
    image: "images/postcards/pc-73.jpg",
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
