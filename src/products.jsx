// ============================================================
//  VelvetHomeFinds – Product Data
//  ✏️  Edit this file to add, remove, or update products.
//
//  HOW TO ADD A PRODUCT:
//  1. Copy one of the objects below
//  2. Paste it at the end of the array (before the closing ])
//  3. Update all the fields
//  4. Make sure to use your Amazon affiliate link in `amazonUrl`
//
//  CATEGORIES (use exactly as written):
//    "kitchen" | "decor" | "storage" | "dining" | "bath" | "bedroom"
//
//  BADGE (optional label on the card):
//    "New" | "Bestseller" | "Trending" | "Fan Fave" | "Gift Idea" | null
//
//  RATING: number from 1 to 5
// ============================================================

export const PRODUCTS = [
  {
    id: 1,
    title: "Boho Ceramic Serving Bowl Set",
    category: "dining",
    badge: "Bestseller",
    price: "$34.99",
    rating: 5,
    reviews: 2841,
    desc: "Handcrafted reactive glaze bowls with stunning earth tones. Perfect for salads, pasta, or decorative display.",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=500&q=80",
    amazonUrl: "https://amazon.com", // 👈 Replace with your Amazon affiliate link
  },
  {
    id: 2,
    title: "Aesthetic Pink Kettle – Rose Quartz Edition",
    category: "kitchen",
    badge: "New",
    price: "$49.00",
    rating: 5,
    reviews: 1230,
    desc: "A blush-pink gooseneck kettle that looks as good on your counter as it brews your morning tea.",
    img: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 3,
    title: "Dried Pampas Grass Bouquet",
    category: "decor",
    badge: "Trending",
    price: "$22.00",
    rating: 5,
    reviews: 4512,
    desc: "Natural boho pampas grass — the perfect statement piece for any shelf, vase, or entryway corner.",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 4,
    title: "Rattan Kitchen Bread Basket",
    category: "kitchen",
    badge: null,
    price: "$18.50",
    rating: 4,
    reviews: 987,
    desc: "Woven seagrass bread and fruit basket — farmhouse meets modern, functional and gorgeous.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 5,
    title: "Linen Storage Cube Organizers",
    category: "storage",
    badge: "Popular",
    price: "$29.99",
    rating: 5,
    reviews: 3102,
    desc: "Set of 6 linen fabric storage cubes in soft sage green — organize every corner in style.",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 6,
    title: "Marble & Gold Soap Dispenser Set",
    category: "bath",
    badge: "New",
    price: "$26.00",
    rating: 5,
    reviews: 1876,
    desc: "A luxurious 3-piece resin dispenser set with gold accents — instant spa vibes for your bathroom.",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 7,
    title: "Velvet Throw Pillow Covers – Dusty Rose",
    category: "bedroom",
    badge: "Bestseller",
    price: "$16.99",
    rating: 5,
    reviews: 5423,
    desc: "Soft velvet pillow covers in the dreamiest dusty rose shade. Pack of 2, 18×18 inch.",
    img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 8,
    title: "Glass Spice Jars with Bamboo Lids",
    category: "kitchen",
    badge: "Fan Fave",
    price: "$31.00",
    rating: 5,
    reviews: 7821,
    desc: "Set of 24 airtight glass jars with bamboo lids and chalkboard labels. Organization goals ✨",
    img: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 9,
    title: "Aesthetic Wicker Wall Hanging",
    category: "decor",
    badge: null,
    price: "$24.00",
    rating: 4,
    reviews: 1100,
    desc: "Handwoven macramé and wicker wall art — earthy, organic, and totally Pinterest-worthy.",
    img: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 10,
    title: "Porcelain Mug Set with Gold Rim",
    category: "dining",
    badge: "Gift Idea",
    price: "$38.00",
    rating: 5,
    reviews: 2034,
    desc: "Set of 4 minimal white porcelain mugs with a delicate gold rim. Perfect for gifting.",
    img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 11,
    title: "Bamboo Bathroom Shelf Organizer",
    category: "bath",
    badge: null,
    price: "$19.99",
    rating: 4,
    reviews: 843,
    desc: "A 3-tier bamboo bathroom organizer for counter or shelf — keeps everything tidy and beautiful.",
    img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
  {
    id: 12,
    title: "Linen Duvet Cover – Sage Green",
    category: "bedroom",
    badge: "Trending",
    price: "$54.00",
    rating: 5,
    reviews: 3210,
    desc: "100% washed linen duvet cover with a relaxed lived-in look. Sleep in pure aesthetic bliss.",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80",
    amazonUrl: "https://amazon.com",
  },
];

// ============================================================
//  CATEGORIES – used to build the filter pills automatically.
//  Add a new entry here if you add a new category above.
// ============================================================
export const CATEGORIES = [
  { key: "all",      label: "✨ All Finds"   },
  { key: "kitchen",  label: "🍳 Kitchen"     },
  { key: "decor",    label: "🌸 Home Décor"  },
  { key: "storage",  label: "🗄️ Storage"     },
  { key: "dining",   label: "🥂 Dining"      },
  { key: "bath",     label: "🛁 Bath & Spa"  },
  { key: "bedroom",  label: "🌙 Bedroom"     },
];

// ============================================================
//  MARQUEE STRIP TEXT – appears in the scrolling banner.
// ============================================================
export const MARQUEE_ITEMS = [
  "Kitchen Finds",
  "Home Décor",
  "Cozy Spaces",
  "Amazon Picks",
  "Pinterest Loves",
  "Boho Vibes",
  "Curated for You",
  "Gift Ideas",
  "Trending Now",
  "Aesthetic Living",
];
