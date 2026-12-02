import { z } from "zod";
import { MAX_QTY_PER_ITEM } from "./constants";

export const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "That email is too long")
    .pipe(z.email("Enter a valid email address")),
});
export type WaitlistInput = z.infer<typeof waitlistSchema>;

export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        slug: z.string().min(1).max(80),
        qty: z.number().int().min(1).max(MAX_QTY_PER_ITEM),
      }),
    )
    .min(1, "Your cart is empty")
    .max(20),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;
