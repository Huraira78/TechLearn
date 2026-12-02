"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { cartReducer, type CartAction, type CartState } from "@/lib/cart";
import { STORAGE_KEYS } from "@/lib/constants";
import { logWarn } from "@/lib/logger";
import { readStorage, writeStorage } from "@/lib/storage";

interface CartContextValue {
  lines: CartState;
  dispatch: (action: CartAction) => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

interface Store {
  hydrated: boolean;
  lines: CartState;
}

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Wraps the pure cart reducer with hydration state. Only the first hydrate applies, and any
 * explicit action before it (e.g. "clear" on the success page) wins over the stored cart.
 */
function storeReducer(store: Store, action: CartAction): Store {
  if (action.type === "hydrate" && store.hydrated) return store;
  return { hydrated: true, lines: cartReducer(store.lines, action) };
}

function readStoredCart(): unknown {
  const raw = readStorage(STORAGE_KEYS.cart);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (error) {
    logWarn("cart:parse-stored", error);
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [store, dispatch] = useReducer(storeReducer, { hydrated: false, lines: [] });
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    dispatch({ type: "hydrate", lines: readStoredCart() });
  }, []);

  useEffect(() => {
    if (!store.hydrated) return;
    writeStorage(STORAGE_KEYS.cart, JSON.stringify(store.lines));
  }, [store]);

  const value = useMemo(
    () => ({ lines: store.lines, dispatch, isOpen, setOpen }),
    [store.lines, isOpen],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Access the cart. Must be used inside <CartProvider>. */
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
