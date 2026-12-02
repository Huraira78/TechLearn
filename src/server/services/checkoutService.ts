import "server-only";
import { findProduct } from "@/data/products";
import { maxQty } from "@/lib/cart";
import { CURRENCY, DEMO_PARAM, ROUTES } from "@/lib/constants";
import { siteUrl } from "@/lib/env";
import { logError } from "@/lib/logger";
import type { CheckoutInput } from "@/lib/schemas";
import { getStripe } from "@/lib/stripe";
import type { Cents, Product, ServiceResult } from "@/types";

interface PricedLine {
  product: Product;
  qty: number;
  unitCents: Cents;
}

const HTTP_CONFLICT = 409;
const HTTP_BAD_GATEWAY = 502;

function mergeQuantities(items: CheckoutInput["items"]): Map<string, number> {
  const merged = new Map<string, number>();
  for (const { slug, qty } of items) merged.set(slug, (merged.get(slug) ?? 0) + qty);
  return merged;
}

/** Re-price a cart from the catalogue. Client-supplied prices are never trusted. */
export function priceCart(items: CheckoutInput["items"]): ServiceResult<PricedLine[]> {
  const lines: PricedLine[] = [];
  for (const [slug, qty] of mergeQuantities(items)) {
    const product = findProduct(slug);
    if (!product)
      return { ok: false, error: "One of the items no longer exists.", status: HTTP_CONFLICT };
    if (product.stock === 0) {
      return { ok: false, error: `${product.name} just sold out.`, status: HTTP_CONFLICT };
    }
    const allowed = maxQty(product.stock);
    if (qty > allowed) {
      return {
        ok: false,
        error: `Only ${allowed} × ${product.name} available per order.`,
        status: HTTP_CONFLICT,
      };
    }
    lines.push({ product, qty, unitCents: product.studentPriceCents });
  }
  return { ok: true, data: lines };
}

/**
 * Start checkout: price the cart, then create a Stripe test-mode session, or return the labelled demo
 * success URL when Stripe is not configured.
 */
export async function startCheckout(
  items: CheckoutInput["items"],
): Promise<ServiceResult<{ url: string; demo: boolean }>> {
  const priced = priceCart(items);
  if (!priced.ok) return priced;

  const stripe = getStripe();
  if (!stripe)
    return { ok: true, data: { url: `${ROUTES.checkoutSuccess}?${DEMO_PARAM}=1`, demo: true } };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: priced.data.map((l) => ({
        quantity: l.qty,
        price_data: {
          currency: CURRENCY,
          unit_amount: l.unitCents,
          product_data: { name: l.product.name, description: l.product.tagline },
        },
      })),
      success_url: `${siteUrl}${ROUTES.checkoutSuccess}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}${ROUTES.store}`,
    });
    if (!session.url) throw new Error("Stripe session has no URL");
    return { ok: true, data: { url: session.url, demo: false } };
  } catch (error) {
    logError("checkout:create-session", error);
    return {
      ok: false,
      error: "Checkout is unavailable right now. Try again.",
      status: HTTP_BAD_GATEWAY,
    };
  }
}
