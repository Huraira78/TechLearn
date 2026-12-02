"use client";

import { ShoppingBag } from "lucide-react";
import { cartCount } from "@/lib/cart";
import { useCart } from "./CartContext";
import styles from "./CartButton.module.scss";

export function CartButton() {
  const { lines, setOpen } = useCart();
  const count = cartCount(lines);
  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => setOpen(true)}
      aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
      data-testid="cart-button"
    >
      <ShoppingBag size={20} aria-hidden />
      {count > 0 && (
        <span className={styles.count} aria-hidden>
          {count}
        </span>
      )}
    </button>
  );
}
