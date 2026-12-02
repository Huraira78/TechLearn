import { NextResponse } from "next/server";
import { CHECKOUT_RATE_LIMIT, CURRENCY, DEMO_PARAM, ROUTES } from "@/lib/constants";
import { priceCart } from "@/lib/checkout";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import { checkoutSchema } from "@/lib/schemas";
import { getStripe } from "@/lib/stripe";

const limit = createRateLimiter(CHECKOUT_RATE_LIMIT);

export async function POST(request: Request) {
  if (!limit(clientIp(request.headers)).ok) {
    return NextResponse.json(
      { error: "Too many checkout attempts. Slow down a little." },
      { status: 429 },
    );
  }

  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid cart" },
      { status: 400 },
    );
  }

  const priced = priceCart(parsed.data.items);
  if (!priced.ok) return NextResponse.json({ error: priced.error }, { status: 409 });

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ url: `${ROUTES.checkoutSuccess}?${DEMO_PARAM}=1`, demo: true });
  }

  const origin = new URL(request.url).origin;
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
      success_url: `${origin}${ROUTES.checkoutSuccess}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${ROUTES.store}`,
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
