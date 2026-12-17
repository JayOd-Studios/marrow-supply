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
    category: "table",
    price: 48,
    wasPrice: 60,
    badge: "Sale",
    rating: 4.5,
    stars: "★★★★☆",
    ratingLabel: "Rated 4.5 out of 5",
    image: trayImage,
    alt: "A wooden tray on a round table beside a vase."
  },
  {
    id: "linen-throw",
    name: "Linen Throw",
    title: "Linen Throw",
    category: "textiles",
    price: 129,
    badge: "New",
    rating: 5,
    stars: "★★★★★",
    ratingLabel: "Rated 5 out of 5",
    image: throwImage,
    alt: "A folded natural linen throw."
  },
  {
    id: "stone-carafe",
    name: "Stone Carafe",
    title: "Stone Carafe",
    category: "glass",
    price: 36,
    wasPrice: 45,
    badge: "Sale",
    rating: 4,
    stars: "★★★★☆",
    ratingLabel: "Rated 4 out of 5",
    image: carafeImage,
    alt: "A clear glass carafe of water beside a glass."
  },
  {
    id: "oak-board",
    name: "Oak Serving Board",
    title: "Oak Serving Board",
    category: "table",
    price: 64,
    badge: "New",
    rating: 5,
    stars: "★★★★★",
    ratingLabel: "Rated 5 out of 5",
    image: boardImage,
    alt: "Wooden serving boards beside a pepper grinder in a kitchen."
  },
  {
    id: "wool-cushion",
    name: "Wool Cushion",
    title: "Wool Cushion",
    category: "textiles",
    price: 58,
    wasPrice: 72,
    badge: "Sale",
    rating: 4.5,
    stars: "★★★★☆",
    ratingLabel: "Rated 4.5 out of 5",
    image: cushionImage,
    alt: "Textured cushions in warm sunlight."
  },
  {
    id: "smoked-tumblers",
    name: "Smoked Tumblers",
    title: "Smoked Tumblers",
    note: "set of two",
    category: "glass",
    price: 44,
    rating: 4,
    stars: "★★★★☆",
    ratingLabel: "Rated 4 out of 5",
    image: tumblersImage,
    alt: "Amber glass tumblers in warm light."
  }
].map((product) => ({
  ...product,
  searchText: [
    product.name,
    product.title,
    product.note,
    product.category,
    product.price,
    product.wasPrice,
    product.ratingLabel,
    "Add to bag"
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
}));

export const journalNotes = [
  {
    meta: "Making · 4 min",
    title: "Why we finish with oil, not lacquer",
    blurb: "A finish should be repairable in a kitchen, not a factory."
  },
  {
    meta: "Materials · 6 min",
    title: "The linen that gets softer",
    blurb: "Six washes in, and the throw finally behaves the way it should."
  },
  {
    meta: "Workshop · 3 min",
    title: "A day with the glass blower",
    blurb: "Starting at 5am, and why every carafe is slightly different."
  }
];
