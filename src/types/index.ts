import type { CATEGORIES } from "@/lib/constants";

export type Category = (typeof CATEGORIES)[number];

/** Money is always stored as integer cents. */
export type Cents = number;

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  priceCents: Cents;
  studentPriceCents: Cents;
  stock: number;
  stockTotal: number;
  popularity: number;
  trending: boolean;
  image: string;
}

export interface Testimonial {
  name: string;
  school: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface CartLine {
  slug: string;
  qty: number;
}

/** Result of a service call: data on success, or a user-facing error with an HTTP status. */
export type ServiceResult<T> = { ok: true; data: T } | { ok: false; error: string; status: number };
