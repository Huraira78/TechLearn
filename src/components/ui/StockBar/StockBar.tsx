import { LOW_STOCK_THRESHOLD } from "@/lib/constants";
import styles from "./StockBar.module.scss";

/** Visual stock indicator, e.g. "12 left". */
export function StockBar({ stock, total }: { stock: number; total: number }) {
  const pct = total > 0 ? Math.max(4, Math.round((stock / total) * 100)) : 0;
  const low = stock <= LOW_STOCK_THRESHOLD;
  const label = stock === 0 ? "Sold out" : `${stock} left`;
  return (
    <div className={styles.wrap}>
      <div
        className={styles.track}
        role="meter"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={stock}
        aria-label="Stock remaining"
      >
        <span className={`${styles.fill} ${low ? styles.low : ""}`} style={{ width: `${pct}%` }} />
      </div>
      <span className={`${styles.label} ${low ? styles.lowText : ""}`}>{label}</span>
    </div>
  );
}
