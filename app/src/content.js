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

export const makerDataNote =
  "Maker names, workshop towns and dimensions are not in the source data. Every card and detail view flags them as not recorded; add real values in content.js.";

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
    maker: null,
    workshopTown: null,
    makes: null,
    dimensions: null,
    care: null,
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
    maker: null,
    workshopTown: null,
    makes: null,
    dimensions: null,
    care: null,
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
    maker: null,
    workshopTown: null,
    makes: null,
    dimensions: null,
    care: null,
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
    maker: null,
    workshopTown: null,
    makes: null,
    dimensions: null,
    care: null,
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
    maker: null,
    workshopTown: null,
    makes: null,
    dimensions: null,
    care: null,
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
    maker: null,
    workshopTown: null,
    makes: null,
    dimensions: null,
    care: null,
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
    date: null,
    title: "Why we finish with oil, not lacquer",
    blurb: "A finish should be repairable in a kitchen, not a factory.",
    image: null
  },
  {
    slug: "linen-gets-softer",
    category: "Materials",
    readTime: "6 min",
    date: null,
    title: "The linen that gets softer",
    blurb: "Six washes in, and the throw finally behaves the way it should.",
    image: null
  },
  {
    slug: "day-with-glass-blower",
    category: "Workshop",
    readTime: "3 min",
    date: null,
    title: "A day with the glass blower",
    blurb: "Starting at 5am, and why every carafe is slightly different.",
    image: null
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

export const journalDataNote =
  "Journal dates and article images are not in the source data. Trail images use existing reference photography; the oil-versus-lacquer Compare slider is skipped until real finish photography exists.";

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

export const stockists = [];

export const stockistCounts = { uk: 12, europe: 3 };

export const stockistDataNote =
  "Stockist names and towns are not in the source data. The brand brief claims 12 UK shops and 3 in Europe; no shop names are invented here.";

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
