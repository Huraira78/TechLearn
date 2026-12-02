"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { cartReducer, type CartAction, type CartState } from "@/lib/cart";
import { findProduct } from "@/data/products";
import { STORAGE_KEYS } from "@/lib/constants";

interface CartContextValue {
  lines: CartState;
  dispatch: (action: CartAction) => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart(): unknown {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const [isOpen, setOpen] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    dispatch({
      type: "hydrate",
      lines: readStoredCart(),
      stockOf: (slug) => findProduct(slug)?.stock,
    });
  }, []);

  useEffect(() => {
    // Skip the initial empty state so it never overwrites the stored cart before hydration.
    if (!hydrated.current) {
      hydrated.current = true;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(lines));
    } catch {
      // Storage unavailable; the cart still works for this session.
    }
  }, [lines]);

  const value = useMemo(() => ({ lines, dispatch, isOpen, setOpen }), [lines, isOpen]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Access the cart. Must be used inside <CartProvider>. */
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
