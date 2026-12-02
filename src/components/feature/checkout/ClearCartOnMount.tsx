"use client";

import { useEffect } from "react";
import { useCart } from "@/components/feature/cart/CartContext";
import { STORAGE_KEYS } from "@/lib/constants";

/**
 * Empties the cart once an order is confirmed. Storage is cleared directly because child effects
 * run before CartProvider's hydrate effect, which would otherwise restore the old lines.
 */
export function ClearCartOnMount() {
  const { dispatch } = useCart();
  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_KEYS.cart);
    } catch {
      // Storage unavailable; clearing in-memory state is enough.
    }
    dispatch({ type: "clear" });
  }, [dispatch]);
  return null;
}
