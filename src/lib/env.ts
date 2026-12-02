import { z } from "zod";

const serverSchema = z.object({
  STRIPE_SECRET_KEY: z
    .string()
    .startsWith("sk_test_", "Only Stripe TEST keys are allowed")
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
});

/**
 * Site URL resolution order: explicit NEXT_PUBLIC_SITE_URL, then Vercel's built-in production
 * domain (set automatically at build time), then localhost for local development.
 */
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || vercelProductionUrl,
});

/** Server-only configuration. Never import this from a client component. */
export function getServerEnv() {
  return serverSchema.parse({ STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY });
}

/** Canonical public base URL, without a trailing slash. */
export const siteUrl = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
