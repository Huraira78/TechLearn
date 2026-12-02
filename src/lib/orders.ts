import "server-only";
import { getStripe } from "./stripe";

export type OrderStatus = "paid" | "demo" | "unconfirmed";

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
  if (!sessionId || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return "unconfirmed";
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid" ? "paid" : "unconfirmed";
  } catch {
    return "unconfirmed";
  }
}
