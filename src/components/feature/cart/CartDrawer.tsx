"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { Drawer } from "@/components/ui/Drawer/Drawer";
import { findProduct } from "@/data/products";
import { cartSubtotal } from "@/lib/cart";
import { MAX_QTY_PER_ITEM, ROUTES } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { useCart } from "./CartContext";
import styles from "./CartDrawer.module.scss";

const studentPrice = (slug: string) => findProduct(slug)?.studentPriceCents;

export function CartDrawer({ checkout }: { checkout?: React.ReactNode }) {
  const { lines, dispatch, isOpen, setOpen } = useCart();
  const items = lines.flatMap((line) => {
    const product = findProduct(line.slug);
    return product ? [{ line, product }] : [];
  });
  const subtotal = cartSubtotal(lines, studentPrice);
  const close = () => setOpen(false);

  return (
    <Drawer
      open={isOpen}
      onClose={close}
      title="Your cart"
      footer={
        items.length > 0 && (
          <>
            <p className={styles.subtotal}>
              <span>Subtotal</span>
              <strong data-testid="cart-subtotal">{formatPrice(subtotal)}</strong>
            </p>
            {checkout}
          </>
        )
      }
    >
      {items.length === 0 ? (
        <div className={styles.empty}>
          <p>Your cart is empty. The good stuff sells out fast.</p>
          <Button href={ROUTES.store} onClick={close}>
            Browse deals
          </Button>
        </div>
      ) : (
        <ul role="list" className={styles.list}>
          {items.map(({ line, product }) => {
            const max = Math.min(product.stock, MAX_QTY_PER_ITEM);
            const setQty = (qty: number) =>
              dispatch({ type: "setQty", slug: product.slug, qty, max: product.stock });
            return (
              <li key={product.slug} className={styles.line} data-testid="cart-line">
                <Image src={product.image} alt="" width={72} height={72} className={styles.thumb} />
                <div className={styles.details}>
                  <Link href={ROUTES.product(product.slug)} onClick={close} className={styles.name}>
                    {product.name}
                  </Link>
                  <span className={styles.price}>
                    {formatPrice(product.studentPriceCents * line.qty)}
                  </span>
                  <div className={styles.qty}>
                    <button
                      type="button"
                      onClick={() => setQty(line.qty - 1)}
                      aria-label={`Decrease quantity of ${product.name}`}
                    >
                      <Minus size={16} aria-hidden />
                    </button>
                    <output aria-live="polite" aria-label={`Quantity of ${product.name}`}>
                      {line.qty}
                    </output>
                    <button
                      type="button"
                      onClick={() => setQty(line.qty + 1)}
                      disabled={line.qty >= max}
                      aria-label={`Increase quantity of ${product.name}`}
                    >
                      <Plus size={16} aria-hidden />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => dispatch({ type: "remove", slug: product.slug })}
                  aria-label={`Remove ${product.name} from cart`}
                >
                  <Trash2 size={18} aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
}
