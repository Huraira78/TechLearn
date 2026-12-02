"use client";

import { Lock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { useCart } from "@/components/feature/cart/CartContext";
import { startCheckout } from "@/services/checkoutApi";
import styles from "./CheckoutButton.module.scss";

export function CheckoutButton() {
  const { lines } = useCart();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    setPending(true);
    setError(null);
    const result = await startCheckout(lines);
    // Reset before navigating so a bfcache restore (Back from Stripe) never shows a stuck button.
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    window.location.assign(result.data.url);
  }

  return (
    <>
      <Button size="lg" block onClick={checkout} disabled={pending || lines.length === 0}>
        <Lock size={18} aria-hidden />
        {pending ? "Redirecting…" : "Checkout"}
      </Button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <p className={styles.note}>Test mode: use card 4242 4242 4242 4242. No real charges.</p>
    </>
  );
}
