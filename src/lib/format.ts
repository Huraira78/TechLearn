import { CURRENCY, LOCALE } from "./constants";
import type { Cents } from "@/types";

const formatter = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: CURRENCY.toUpperCase(),
});

/** Format integer cents as a currency string, e.g. 1999 → "$19.99". */
export function formatPrice(cents: Cents): string {
  return formatter.format(cents / 100);
}

/** Whole-number percentage saved between a regular and a student price. */
export function percentOff(regular: Cents, student: Cents): number {
  if (regular <= 0 || student >= regular) return 0;
  return Math.round(((regular - student) / regular) * 100);
}
