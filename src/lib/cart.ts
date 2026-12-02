import { MAX_QTY_PER_ITEM } from "./constants";
import type { CartLine, Cents } from "@/types";

export type CartState = readonly CartLine[];

export type CartAction =
  | { type: "add"; slug: string; qty?: number; max?: number }
  | { type: "setQty"; slug: string; qty: number; max?: number }
  | { type: "remove"; slug: string }
  | { type: "clear" }
  | { type: "hydrate"; lines: unknown; stockOf?: (slug: string) => number | undefined };

const clamp = (qty: number, max = MAX_QTY_PER_ITEM) =>
  Math.max(0, Math.min(Math.floor(qty), Math.min(max, MAX_QTY_PER_ITEM)));

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.slug === "string" && typeof v.qty === "number" && Number.isFinite(v.qty);
}

/** Pure cart reducer. Quantities are clamped to stock and MAX_QTY_PER_ITEM; zero removes the line. */
export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const existing = state.find((l) => l.slug === action.slug);
      const qty = clamp((existing?.qty ?? 0) + (action.qty ?? 1), action.max);
      if (qty === 0) return state.filter((l) => l.slug !== action.slug);
      return existing
        ? state.map((l) => (l.slug === action.slug ? { ...l, qty } : l))
        : [...state, { slug: action.slug, qty }];
    }
    case "setQty": {
      const qty = clamp(action.qty, action.max);
      return qty === 0
        ? state.filter((l) => l.slug !== action.slug)
        : state.map((l) => (l.slug === action.slug ? { ...l, qty } : l));
    }
    case "remove":
      return state.filter((l) => l.slug !== action.slug);
    case "clear":
      return [];
    case "hydrate":
      if (!Array.isArray(action.lines)) return [];
      return action.lines.filter(isCartLine).flatMap((l) => {
        const stock = action.stockOf ? action.stockOf(l.slug) : MAX_QTY_PER_ITEM;
        if (stock === undefined) return [];
        const qty = clamp(l.qty, stock);
        return qty > 0 ? [{ slug: l.slug, qty }] : [];
      });
  }
}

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
