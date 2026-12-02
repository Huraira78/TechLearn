import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, GraduationCap, ShieldCheck, Truck } from "lucide-react";
import { AddToCart } from "@/components/feature/store/AddToCart";
import { PriceTag } from "@/components/feature/store/PriceTag";
import { Badge } from "@/components/ui/Badge/Badge";
import { StockBar } from "@/components/ui/StockBar/StockBar";
import { getProduct, getProducts } from "@/data/products";
import { ROUTES } from "@/lib/constants";
import { percentOff } from "@/lib/format";
import styles from "./product.module.scss";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [{ url: product.image }] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  return (
    <div className="container section">
      <Link href={ROUTES.store} className={styles.back}>
        <ArrowLeft size={18} aria-hidden /> All deals
      </Link>
      <div className={styles.layout}>
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className={styles.image}
        />
        <div className={styles.info}>
          <div className={styles.badges}>
            <Badge tone="neutral">{product.category}</Badge>
            <Badge tone="accent">
              <GraduationCap size={14} aria-hidden /> Student price
            </Badge>
            <Badge tone="hot">
              Save {percentOff(product.priceCents, product.studentPriceCents)}%
            </Badge>
          </div>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.tagline}>{product.tagline}</p>
          <PriceTag price={product.priceCents} studentPrice={product.studentPriceCents} large />
          <StockBar stock={product.stock} total={product.stockTotal} />
          <p>{product.description}</p>
          <AddToCart
            slug={product.slug}
            name={product.name}
            stock={product.stock}
            size="lg"
            block
          />
          <ul role="list" className={styles.perks}>
            <li>
              <Truck size={18} aria-hidden /> Free campus pickup
            </li>
            <li>
              <ShieldCheck size={18} aria-hidden /> Test-mode checkout, so no real charges
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
