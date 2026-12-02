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

/** Public, browser-safe configuration. NEXT_PUBLIC_* values are inlined at build time. */
export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
});

/** Server-only configuration. Never import this from a client component. */
export function getServerEnv() {
  return serverSchema.parse({ STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY });
}

export const siteUrl = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
