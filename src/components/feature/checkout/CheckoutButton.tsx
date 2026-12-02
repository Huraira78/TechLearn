"use client";

import { Lock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { useCart } from "@/components/feature/cart/CartContext";
import { ROUTES } from "@/lib/constants";
import styles from "./CheckoutButton.module.scss";

export function CheckoutButton() {
  const { lines } = useCart();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    setPending(true);
    setError(null);
    try {
      const res = await fetch(ROUTES.api.checkout, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines.map(({ slug, qty }) => ({ slug, qty })) }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout failed");
      window.location.assign(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed");
      setPending(false);
    }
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
