export const SITE = {
  name: "CampusDrop",
  tagline: "Student deals that drop tonight.",
  description:
    "Limited-time student deals and merch drops. Tech, study gear, dorm upgrades, food and merch at student prices.",
} as const;

export const CATEGORIES = ["Tech", "Study", "Dorm", "Food", "Merch"] as const;

export const ALL_CATEGORIES = "All" as const;

export const SORT_OPTIONS = {
  popular: "Most popular",
  priceAsc: "Price: low to high",
  priceDesc: "Price: high to low",
} as const;
export type SortKey = keyof typeof SORT_OPTIONS;
export const DEFAULT_SORT: SortKey = "popular";

export const ROUTES = {
  home: "/",
  store: "/store",
  product: (slug: string) => `/store/${slug}`,
  checkoutSuccess: "/checkout/success",
  api: { waitlist: "/api/waitlist", checkout: "/api/checkout" },
} as const;

export const STORAGE_KEYS = { cart: "campusdrop.cart", theme: "campusdrop.theme" } as const;

export const THEMES = { light: "light", dark: "dark" } as const;
export type Theme = (typeof THEMES)[keyof typeof THEMES];

/** Tonight's drop opens at this local hour (24h clock). */
export const DROP_HOUR = 20;

export const LOW_STOCK_THRESHOLD = 15;
export const MAX_QTY_PER_ITEM = 5;
export const CURRENCY = "usd" as const;
export const LOCALE = "en-US" as const;

export const WAITLIST_JOINED_MESSAGE = "You're on the list! We'll ping you before the drop.";
export const STRIPE_SESSION_ID_PATTERN = /^cs_(test|live)_[A-Za-z0-9]+$/;

export const EMAIL_ERROR = "Enter a valid email address";

export const WAITLIST_RATE_LIMIT = { max: 5, windowMs: 60_000 } as const;

export const CHECKOUT_RATE_LIMIT = { max: 10, windowMs: 60_000 } as const;
export const DEMO_PARAM = "demo" as const;
