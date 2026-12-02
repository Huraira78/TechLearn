import { findProduct } from "@/data/products";
import { MAX_QTY_PER_ITEM } from "./constants";
import type { CartLine, Cents } from "@/types";

export type CartState = readonly CartLine[];

export type CartAction =
  | { type: "add"; slug: string; qty?: number }
  | { type: "setQty"; slug: string; qty: number }
  | { type: "remove"; slug: string }
  | { type: "clear" }
  | { type: "hydrate"; lines: unknown };

/** Most units of one product a single order may hold: its stock, capped at MAX_QTY_PER_ITEM. */
export function maxQty(stock: number): number {
  return Math.max(0, Math.min(stock, MAX_QTY_PER_ITEM));
}

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.slug === "string" && typeof v.qty === "number" && Number.isFinite(v.qty);
}

/**
 * Build a pure cart reducer around a stock lookup. Every quantity is clamped to maxQty(stock);
 * zero removes the line, and unknown products are dropped.
 */
export function createCartReducer(stockOf: (slug: string) => number | undefined) {
  const clamp = (slug: string, qty: number) => {
    const stock = stockOf(slug);
    return stock === undefined ? 0 : Math.max(0, Math.min(Math.floor(qty), maxQty(stock)));
  };
  const withQty = (state: CartState, slug: string, qty: number): CartState => {
    if (qty === 0) return state.filter((l) => l.slug !== slug);
    return state.some((l) => l.slug === slug)
      ? state.map((l) => (l.slug === slug ? { slug, qty } : l))
      : [...state, { slug, qty }];
  };

  return function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
      case "add": {
        const current = state.find((l) => l.slug === action.slug)?.qty ?? 0;
        return withQty(state, action.slug, clamp(action.slug, current + (action.qty ?? 1)));
      }
      case "setQty":
        return state.some((l) => l.slug === action.slug)
          ? withQty(state, action.slug, clamp(action.slug, action.qty))
          : state;
      case "remove":
        return state.filter((l) => l.slug !== action.slug);
      case "clear":
        return [];
      case "hydrate":
        if (!Array.isArray(action.lines)) return [];
        return action.lines
          .filter(isCartLine)
          .map((l) => ({ slug: l.slug, qty: clamp(l.slug, l.qty) }))
          .filter((l) => l.qty > 0);
    }
  };
}

/** The app's cart reducer, bound to the product catalogue. */
export const cartReducer = createCartReducer((slug) => findProduct(slug)?.stock);

/** Total number of items in the cart. */
export function cartCount(lines: CartState): number {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

/** Subtotal in cents, using a price lookup so prices never come from client state. */
export function cartSubtotal(
  lines: CartState,
  priceOf: (slug: string) => Cents | undefined,
): Cents {
  return lines.reduce((sum, l) => sum + (priceOf(l.slug) ?? 0) * l.qty, 0);
}
