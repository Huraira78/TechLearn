"use client";

import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { useCart } from "@/components/feature/cart/CartContext";

interface AddToCartProps {
  slug: string;
  name: string;
  stock: number;
  size?: "sm" | "md" | "lg";
  block?: boolean;
}

export function AddToCart({ slug, name, stock, size = "md", block = false }: AddToCartProps) {
  const { dispatch, setOpen } = useCart();
  const soldOut = stock === 0;
  return (
    <Button
      size={size}
      block={block}
      disabled={soldOut}
      aria-label={soldOut ? `${name} is sold out` : `Add ${name} to cart`}
      onClick={() => {
        dispatch({ type: "add", slug, max: stock });
        setOpen(true);
      }}
    >
      <ShoppingBag size={18} aria-hidden />
      {soldOut ? "Sold out" : "Add to cart"}
    </Button>
  );
}
