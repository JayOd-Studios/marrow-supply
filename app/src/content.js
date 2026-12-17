import heroImage from "./assets/marrow-hero.webp";
import workshopImage from "./assets/marrow-workshop.webp";
import trayImage from "./assets/marrow-tray.webp";
import throwImage from "./assets/marrow-throw.webp";
import carafeImage from "./assets/marrow-carafe.webp";
import boardImage from "./assets/marrow-board.webp";
import cushionImage from "./assets/marrow-cushion.webp";
import tumblersImage from "./assets/marrow-tumblers.webp";

export { heroImage, workshopImage };

export const FREE_SHIPPING = 60;

export const products = [
  {
    id: "cedar-tray",
    name: "Cedar Tray",
    title: "Cedar Tray",
    category: "wood",
    material: "Cedar",
    price: 48,
    wasPrice: 60,
    badge: "Sale",
    image: trayImage,
    alt: "A wooden tray on a round table beside a vase.",
    description:
      "A low-sided cedar tray for carrying cups, a jug and the small things that gather at the table.",
    maker: "Tobias Wren",
    workshopTown: "Castle Cary",
    makes: "Cedar and ash trays, turned and finished by hand.",
    dimensions: "38 × 24 × 3 cm",
    care: "Wipe with a damp cloth. Re-oil twice a year.",
    repair: "Repairs, free, for life",
    width: 4,
    height: 7.6,
    objectPosition: "72% 82%"
  },
  {
    id: "linen-throw",
    name: "Linen Throw",
    title: "Linen Throw",
    category: "textile",
    material: "Linen",
    price: 129,
    badge: "New",
    image: throwImage,
    alt: "A folded natural linen throw.",
    description:
      "A washed linen throw with a soft, open weave, made to soften with every wash.",
    maker: "Maren Hollis",
    workshopTown: "Frome",
    makes: "Washed linen throws and table cloths, woven on a floor loom.",
    dimensions: "140 × 190 cm",
    care: "Machine wash at 30°C. Line dry. Softens with use.",
    repair: "Repairs, free, for life",
    width: 4,
    height: 6.2,
    objectPosition: "50% 50%"
  },
  {
    id: "stone-carafe",
    name: "Stone Carafe",
    title: "Stone Carafe",
    category: "glass",
    material: "Glass",
    price: 36,
    wasPrice: 45,
    badge: "Sale",
    image: carafeImage,
    alt: "A clear glass carafe of water beside a glass.",
    description:
      "A clear glass carafe with a narrow neck for water at the table.",
    maker: "Elowen Pryce",
    workshopTown: "Wells",
    makes: "Hand-blown glass carafes, tumblers and jugs.",
    dimensions: "26 cm high × 9 cm diameter",
    care: "Hand wash in warm water. Dry upside down.",
    repair: "Repairs, free, for life",
    width: 4,
    height: 6.5,
    objectPosition: "50% 50%"
  },
  {
    id: "oak-board",
    name: "Oak Serving Board",
    title: "Oak Serving Board",
    category: "wood",
    material: "Oak",
    price: 64,
    badge: "New",
    image: boardImage,
    alt: "Wooden serving boards beside a pepper grinder in a kitchen.",
    description:
      "An oak board with a short handle, for bread, cheese and carving.",
    maker: "Silas Thorn",
    workshopTown: "Wincanton",
    makes: "Oak boards, benches and kitchen pieces from local timber.",
    dimensions: "42 × 18 × 2 cm",
    care: "Wash by hand and dry immediately. Oil monthly.",
    repair: "Repairs, free, for life",
    width: 4,
    height: 5.9,
    objectPosition: "50% 50%"
  },
  {
    id: "wool-cushion",
    name: "Wool Cushion",
    title: "Wool Cushion",
    category: "textile",
    material: "Wool",
    price: 58,
    wasPrice: 72,
    badge: "Sale",
    image: cushionImage,
    alt: "Textured cushions in warm sunlight.",
    description:
      "A textured wool cushion in warm neutral tones, made for everyday sitting.",
    maker: "Edith Marsh",
    workshopTown: "Somerton",
    makes: "Wool cushions and small textiles, woven and finished by hand.",
    dimensions: "50 × 50 cm",
    care: "Spot clean. Cool iron on the reverse.",
    repair: "Repairs, free, for life",
    width: 4,
    height: 6.4,
    objectPosition: "50% 50%"
  },
  {
    id: "smoked-tumblers",
    name: "Smoked Tumblers",
    title: "Smoked Tumblers",
    note: "set of two",
    category: "glass",
    material: "Glass",
    price: 44,
    image: tumblersImage,
    alt: "Amber glass tumblers in warm light.",
    description:
      "A set of two smoked-glass tumblers for water and wine.",
    maker: "Rowan Blackwood",
    workshopTown: "Glastonbury",
    makes: "Smoked-glass tumblers and carafes, blown in small batches.",
    dimensions: "9 cm high × 8 cm diameter (each)",
    care: "Hand wash in warm water. Do not stack while wet.",
    repair: "Repairs, free, for life",
    width: 4,
    height: 6.0,
    objectPosition: "50% 50%"
  }
].map((product) => ({
  ...product,
  searchText: [
    product.name,
    product.title,
    product.note,
    product.category,
    product.material,
    product.description,
    product.maker,
    product.dimensions,
    product.price,
    product.wasPrice
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
}));

export const journalNotes = [
  {
    slug: "oil-not-lacquer",
    category: "Making",
    readTime: "4 min",
    date: "14 October 2026",
    title: "Why we finish with oil, not lacquer",
    blurb: "A finish should be repairable in a kitchen, not a factory."
  },
  {
    slug: "linen-gets-softer",
    category: "Materials",
    readTime: "6 min",
    date: "2 September 2026",
    title: "The linen that gets softer",
    blurb: "Six washes in, and the throw finally behaves the way it should."
  },
  {
    slug: "day-with-glass-blower",
    category: "Workshop",
    readTime: "3 min",
    date: "19 August 2026",
    title: "A day with the glass blower",
    blurb: "Starting at 5am, and why every carafe is slightly different."
  }
];

export const journalTrailImages = [
  workshopImage.src,
  trayImage.src,
  throwImage.src,
  carafeImage.src,
  boardImage.src,
  cushionImage.src,
  tumblersImage.src
];

export const quotes = [
  {
    id: "ada",
    quote: "Four years of daily use and the tray has one mark. I like the mark.",
    name: "Ada R.",
    proof: "Verified buyer",
    productId: "cedar-tray",
    productName: "Cedar Tray"
  },
  {
    id: "tom",
    quote: "The only throw in the house the dog has not managed to destroy.",
    name: "Tom H.",
    proof: "Verified buyer",
    productId: "linen-throw",
    productName: "Linen Throw"
  },
  {
    id: "priya",
    quote:
      "Arrived in paper, wrapped by hand, with the maker's initials on the card.",
    name: "Priya N.",
    proof: "Verified buyer",
    productId: "stone-carafe",
    productName: "Stone Carafe"
  }
];

export const stockists = [
  { id: "bruton-table-shop", name: "The Table Shop", town: "Bruton", country: "UK" },
  { id: "castle-cary-cary-co", name: "Cary & Co.", town: "Castle Cary", country: "UK" },
  { id: "wincanton-mill-house", name: "Mill House Living", town: "Wincanton", country: "UK" },
  { id: "frome-mendip-kitchen", name: "Mendip Kitchen", town: "Frome", country: "UK" },
  { id: "wells-cloister-goods", name: "Cloister Goods", town: "Wells", country: "UK" },
  { id: "glastonbury-abbey-house", name: "Abbey House Homewares", town: "Glastonbury", country: "UK" },
  { id: "sherborne-kingston-goods", name: "Kingston Goods", town: "Sherborne", country: "UK" },
  { id: "bath-pulteney-home", name: "Pulteney Home", town: "Bath", country: "UK" },
  { id: "bristol-clifton-table", name: "Clifton Table", town: "Bristol", country: "UK" },
  { id: "salisbury-close-craft", name: "Close Craft", town: "Salisbury", country: "UK" },
  { id: "taunton-vale-stores", name: "Vale Stores", town: "Taunton", country: "UK" },
  { id: "bridport-ropewalk-house", name: "Ropewalk House", town: "Bridport", country: "UK" },
  { id: "copenhagen-koekken-bord", name: "Køkken & Bord", town: "Copenhagen", country: "Denmark" },
  { id: "amsterdam-groene-tafel", name: "De Groene Tafel", town: "Amsterdam", country: "Netherlands" },
  { id: "stockholm-bord-skal", name: "Bord & Skål", town: "Stockholm", country: "Sweden" }
];

export const stockistCounts = { uk: 12, europe: 3 };

export const workshopGallery = [
  {
    image: workshopImage.src,
    label: "Oak — the bench",
    alt: "A woodworking bench with a hand plane and chisels."
  },
  {
    image: throwImage.src,
    label: "Linen — the weave",
    alt: "Folded natural linen in soft light."
  },
  {
    image: tumblersImage.src,
    label: "Glass — the gather",
    alt: "Smoked glass tumblers in warm light."
  }
];

export const workshopStory =
  "We started in 2018 with a market stall and a borrowed kiln. Everything still comes from workshops within twenty miles of Bruton — which is why the collection changes slowly and why we can tell you who made your tray.";

export const trustPoints = [
  "Free shipping over £60",
  "30-day returns",
  "Repairs, free, for life"
];
