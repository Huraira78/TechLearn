import Image from "next/image";
import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { PriceTag } from "@/components/feature/store/PriceTag";
import { getProducts } from "@/data/products";
import { ROUTES } from "@/lib/constants";
import styles from "./TrendingStrip.module.scss";

export async function TrendingStrip() {
  const trending = (await getProducts()).filter((p) => p.trending);
  return (
    <section className="section" aria-labelledby="trending-title">
      <div className="container">
        <h2 id="trending-title" className={styles.heading}>
          <TrendingUp aria-hidden /> Trending on campus
        </h2>
      </div>
      <ul role="list" className={styles.strip}>
        {trending.map((p) => (
          <li key={p.slug} className={styles.item}>
            <Link href={ROUTES.product(p.slug)} className={styles.card}>
              <Image
                src={p.image}
                alt=""
                width={240}
                height={240}
                sizes="240px"
                className={styles.image}
              />
              <span className={styles.name}>{p.name}</span>
              <PriceTag price={p.priceCents} studentPrice={p.studentPriceCents} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
