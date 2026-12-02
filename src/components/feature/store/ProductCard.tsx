import Image from "next/image";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/Badge/Badge";
import { StockBar } from "@/components/ui/StockBar/StockBar";
import { ROUTES } from "@/lib/constants";
import { percentOff } from "@/lib/format";
import type { Product } from "@/types";
import { AddToCart } from "./AddToCart";
import { PriceTag } from "./PriceTag";
import styles from "./ProductCard.module.scss";

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className={styles.card} data-testid="product-card">
      <Link href={ROUTES.product(p.slug)} className={styles.media}>
        <Image
          src={p.image}
          alt={p.name}
          width={400}
          height={400}
          sizes="(min-width: 1024px) 280px, (min-width: 480px) 45vw, 90vw"
        />
        <span className={styles.badges}>
          <Badge tone="accent">
            <GraduationCap size={14} aria-hidden /> Student price
          </Badge>
          <Badge tone="hot">-{percentOff(p.priceCents, p.studentPriceCents)}%</Badge>
        </span>
      </Link>
      <div className={styles.body}>
        <Badge tone="neutral">{p.category}</Badge>
        <h3 className={styles.name}>
          <Link href={ROUTES.product(p.slug)}>{p.name}</Link>
        </h3>
        <p className={styles.tagline}>{p.tagline}</p>
        <PriceTag price={p.priceCents} studentPrice={p.studentPriceCents} />
        <StockBar stock={p.stock} total={p.stockTotal} />
        <AddToCart slug={p.slug} name={p.name} stock={p.stock} block />
      </div>
    </article>
  );
}
