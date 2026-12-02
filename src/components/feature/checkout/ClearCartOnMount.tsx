"use client";

import { useEffect } from "react";
import { useCart } from "@/components/feature/cart/CartContext";

/** Empties the cart once an order is confirmed. */
export function ClearCartOnMount() {
  const { dispatch } = useCart();
  useEffect(() => {
    dispatch({ type: "clear" });
  }, [dispatch]);
  return null;
}
