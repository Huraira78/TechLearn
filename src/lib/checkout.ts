import { findProduct } from "@/data/products";
import { MAX_QTY_PER_ITEM } from "./constants";
import type { CheckoutInput } from "./schemas";
import type { Cents, Product } from "@/types";

export interface PricedLine {
  product: Product;
  qty: number;
  unitCents: Cents;
}

export type PriceResult =
  { ok: true; lines: PricedLine[]; totalCents: Cents } | { ok: false; error: string };

/** Re-price a cart on the server from the catalogue. Client-supplied prices are never trusted. */
export function priceCart(items: CheckoutInput["items"]): PriceResult {
  const merged = new Map<string, number>();
  for (const { slug, qty } of items) merged.set(slug, (merged.get(slug) ?? 0) + qty);

  const lines: PricedLine[] = [];
  for (const [slug, qty] of merged) {
    const product = findProduct(slug);
    if (!product) return { ok: false, error: "One of the items no longer exists." };
    if (product.stock === 0) return { ok: false, error: `${product.name} just sold out.` };
    const allowed = Math.min(product.stock, MAX_QTY_PER_ITEM);
    if (qty > allowed) {
      return { ok: false, error: `Only ${allowed} × ${product.name} available per order.` };
    }
    lines.push({
      product,
      qty,
      unitCents: product.studentPriceCents,
    });
  }
  const totalCents = lines.reduce((sum, l) => sum + l.unitCents * l.qty, 0);
  return { ok: true, lines, totalCents };
}
