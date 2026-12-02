import "server-only";
import { STRIPE_SESSION_ID_PATTERN } from "@/lib/constants";
import { logError } from "@/lib/logger";
import { getStripe } from "@/lib/stripe";

type OrderStatus = "paid" | "demo" | "unconfirmed";

/**
 * Decide what the success page may claim. Only a Stripe session with payment_status "paid" counts,
 * and demo mode is accepted only when Stripe is not configured.
 */
export async function getOrderStatus(
  sessionId: string | undefined,
  isDemo: boolean,
): Promise<OrderStatus> {
  const stripe = getStripe();
  if (!stripe) return isDemo ? "demo" : "unconfirmed";
  if (!sessionId || !STRIPE_SESSION_ID_PATTERN.test(sessionId)) return "unconfirmed";
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid" ? "paid" : "unconfirmed";
  } catch (error) {
    logError("orders:retrieve-session", error);
    return "unconfirmed";
  }
}
