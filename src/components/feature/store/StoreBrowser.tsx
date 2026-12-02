"use client";

import { Search } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import {
  ALL_CATEGORIES,
  CATEGORIES,
  DEFAULT_SORT,
  SORT_OPTIONS,
  type SortKey,
} from "@/lib/constants";
import type { Category, Product } from "@/types";
import { ProductCard } from "./ProductCard";
import styles from "./StoreBrowser.module.scss";

type Filter = Category | typeof ALL_CATEGORIES;

const SORTERS: Record<SortKey, (a: Product, b: Product) => number> = {
  popular: (a, b) => b.popularity - a.popularity,
  priceAsc: (a, b) => a.studentPriceCents - b.studentPriceCents,
  priceDesc: (a, b) => b.studentPriceCents - a.studentPriceCents,
};

export function StoreBrowser({ products }: { products: readonly Product[] }) {
  const [category, setCategory] = useState<Filter>(ALL_CATEGORIES);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>(DEFAULT_SORT);
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return products
      .filter((p) => category === ALL_CATEGORIES || p.category === category)
      .filter((p) => !q || `${p.name} ${p.tagline} ${p.category}`.toLowerCase().includes(q))
      .toSorted(SORTERS[sort]);
  }, [products, category, deferredQuery, sort]);

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.chips} role="group" aria-label="Filter by category">
          {[ALL_CATEGORIES, ...CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              className={styles.chip}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className={styles.controls}>
          <label className={styles.search}>
            <Search size={18} aria-hidden />
            <span className="sr-only">Search products</span>
            <input
              type="search"
              placeholder="Search deals…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className={styles.sort}>
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              {Object.entries(SORT_OPTIONS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <p className={styles.count} aria-live="polite">
        {visible.length} {visible.length === 1 ? "deal" : "deals"}
      </p>
      {visible.length > 0 ? (
        <ul role="list" className={styles.grid}>
          {visible.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>No deals match that. Try another search.</p>
      )}
    </>
  );
}
