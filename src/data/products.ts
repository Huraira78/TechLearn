import type { Product } from "@/types";

const PRODUCTS: readonly Product[] = [
  {
    slug: "noise-cancel-buds",
    name: "Hush Buds Pro",
    tagline: "ANC earbuds for loud dorms",
    description:
      "Active noise cancelling earbuds with 30-hour battery life, wireless charging case and a transparency mode for when your roommate is talking to you.",
    category: "Tech",
    priceCents: 12900,
    studentPriceCents: 7900,
    stock: 12,
    stockTotal: 80,
    popularity: 98,
    trending: true,
    image: "/products/buds.svg",
    emoji: "🎧",
  },
  {
    slug: "power-bank-20k",
    name: "LectureLast 20K",
    tagline: "Charge a laptop between classes",
    description:
      "20,000 mAh USB-C power bank with 65W output. Enough to top up your laptop during a three-hour lab.",
    category: "Tech",
    priceCents: 6900,
    studentPriceCents: 3900,
    stock: 34,
    stockTotal: 120,
    popularity: 87,
    trending: true,
    image: "/products/powerbank.svg",
    emoji: "🔋",
  },
  {
    slug: "laptop-stand",
    name: "Fold Stand",
    tagline: "Fix your library posture",
    description:
      "Aluminium folding laptop stand with six height settings that fits in a sleeve pocket.",
    category: "Tech",
    priceCents: 4500,
    studentPriceCents: 2400,
    stock: 51,
    stockTotal: 90,
    popularity: 64,
    trending: false,
    image: "/products/stand.svg",
    emoji: "💻",
  },
  {
    slug: "smart-notebook",
    name: "Reusable Smart Notebook",
    tagline: "Scan, wipe, repeat",
    description:
      "Write with any erasable pen, scan pages to the cloud, then wipe them clean with a damp cloth. One notebook for the whole degree.",
    category: "Study",
    priceCents: 3400,
    studentPriceCents: 1900,
    stock: 8,
    stockTotal: 60,
    popularity: 91,
    trending: true,
    image: "/products/notebook.svg",
    emoji: "📓",
  },
  {
    slug: "highlighter-pack",
    name: "Pastel Highlighter Pack",
    tagline: "12 colours, zero bleed",
    description:
      "Twelve soft-tone highlighters with chisel tips that won't bleed through thin textbook pages.",
    category: "Study",
    priceCents: 1600,
    studentPriceCents: 799,
    stock: 140,
    stockTotal: 200,
    popularity: 58,
    trending: false,
    image: "/products/highlighters.svg",
    emoji: "🖍️",
  },
  {
    slug: "focus-timer",
    name: "Cube Focus Timer",
    tagline: "Flip to start a pomodoro",
    description:
      "Flip the cube to start a 5, 15, 25 or 50 minute focus session. No phone, no distractions.",
    category: "Study",
    priceCents: 2900,
    studentPriceCents: 1500,
    stock: 27,
    stockTotal: 70,
    popularity: 72,
    trending: false,
    image: "/products/timer.svg",
    emoji: "⏱️",
  },
  {
    slug: "led-strip",
    name: "Vibe LED Strip 5m",
    tagline: "Dorm glow-up in 5 minutes",
    description:
      "App-controlled RGB LED strip with music sync. Peel, stick, and your dorm looks like a music video.",
    category: "Dorm",
    priceCents: 3900,
    studentPriceCents: 1900,
    stock: 5,
    stockTotal: 100,
    popularity: 95,
    trending: true,
    image: "/products/led.svg",
    emoji: "🌈",
  },
  {
    slug: "mini-fridge-organiser",
    name: "Mini Fridge Organiser",
    tagline: "Fit twice the snacks",
    description:
      "Stackable clear bins designed for compact dorm fridges. Your roommate will finally stop stealing your yoghurt (maybe).",
    category: "Dorm",
    priceCents: 2400,
    studentPriceCents: 1200,
    stock: 44,
    stockTotal: 80,
    popularity: 49,
    trending: false,
    image: "/products/fridge.svg",
    emoji: "🧊",
  },
  {
    slug: "ramen-box",
    name: "Midnight Ramen Box",
    tagline: "12 premium ramen packs",
    description:
      "A curated box of 12 premium instant ramen packs from Japan, Korea and Taiwan, ranked by our student taste panel.",
    category: "Food",
    priceCents: 3200,
    studentPriceCents: 1800,
    stock: 19,
    stockTotal: 150,
    popularity: 89,
    trending: true,
    image: "/products/ramen.svg",
    emoji: "🍜",
  },
  {
    slug: "cold-brew-kit",
    name: "Cold Brew Kit",
    tagline: "Café coffee for $0.40 a cup",
    description:
      "A reusable cold brew bottle plus 500g of medium-roast grounds. Brew overnight and skip the café queue.",
    category: "Food",
    priceCents: 2800,
    studentPriceCents: 1600,
    stock: 63,
    stockTotal: 90,
    popularity: 66,
    trending: false,
    image: "/products/coldbrew.svg",
    emoji: "☕",
  },
  {
    slug: "drop-hoodie",
    name: "CampusDrop Hoodie",
    tagline: "Limited run, never restocked",
    description:
      "Heavyweight 400gsm hoodie in the drop's signature colourway. Numbered run of 200, and it won't be restocked.",
    category: "Merch",
    priceCents: 6500,
    studentPriceCents: 3900,
    stock: 3,
    stockTotal: 200,
    popularity: 99,
    trending: true,
    image: "/products/hoodie.svg",
    emoji: "🧥",
  },
  {
    slug: "sticker-pack",
    name: "Laptop Sticker Pack",
    tagline: "30 vinyl stickers",
    description:
      "Thirty waterproof vinyl stickers made by student artists. Your laptop lid deserves better.",
    category: "Merch",
    priceCents: 1200,
    studentPriceCents: 500,
    stock: 220,
    stockTotal: 300,
    popularity: 77,
    trending: false,
    image: "/products/stickers.svg",
    emoji: "✨",
  },
];

/** All products in the catalogue. Swap this for a CMS/DB call without touching UI code. */
export async function getProducts(): Promise<readonly Product[]> {
  return PRODUCTS;
}

/** A single product by slug, or undefined when it does not exist. */
export async function getProduct(slug: string): Promise<Product | undefined> {
  return PRODUCTS.find((p) => p.slug === slug);
}

/** Synchronous lookup for server-side price validation and the client cart. */
export function findProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
