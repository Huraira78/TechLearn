import "server-only";
import Stripe from "stripe";
import { getServerEnv } from "./env";

let client: Stripe | null | undefined;

/** Stripe client in TEST mode, or null when no secret key is configured (demo checkout). */
export function getStripe(): Stripe | null {
  if (client === undefined) {
    const key = getServerEnv().STRIPE_SECRET_KEY;
    client = key ? new Stripe(key) : null;
  }
  return client;
}
