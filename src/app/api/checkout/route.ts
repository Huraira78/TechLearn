import { NextResponse } from "next/server";
import { parseBody, rateLimitGuard } from "@/lib/api";
import { CHECKOUT_RATE_LIMIT, CURRENCY, DEMO_PARAM, ROUTES } from "@/lib/constants";
import { priceCart } from "@/lib/checkout";
import { siteUrl } from "@/lib/env";
import { checkoutSchema } from "@/lib/schemas";
import { getStripe } from "@/lib/stripe";

const guard = rateLimitGuard(
  CHECKOUT_RATE_LIMIT,
  "Too many checkout attempts. Slow down a little.",
);

export async function POST(request: Request) {
  const limited = guard(request);
  if (limited) return limited;

  const body = await parseBody(request, checkoutSchema);
  if ("response" in body) return body.response;

  const priced = priceCart(body.data.items);
  if (!priced.ok) return NextResponse.json({ error: priced.error }, { status: 409 });

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ url: `${ROUTES.checkoutSuccess}?${DEMO_PARAM}=1`, demo: true });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: priced.lines.map((l) => ({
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
    return NextResponse.json({ url: session.url, demo: false });
  } catch (error) {
    console.error("[checkout] Stripe session failed", error);
    return NextResponse.json(
      { error: "Checkout is unavailable right now. Try again." },
      { status: 502 },
    );
  }
}
