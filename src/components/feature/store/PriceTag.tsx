import { formatPrice } from "@/lib/format";
import styles from "./PriceTag.module.scss";

export function PriceTag({
  price,
  studentPrice,
  large = false,
}: {
  price: number;
  studentPrice: number;
  large?: boolean;
}) {
  return (
    <p className={`${styles.price} ${large ? styles.large : ""}`}>
      <span className={styles.student}>{formatPrice(studentPrice)}</span>
      <s className={styles.regular}>
        <span className="sr-only">Regular price </span>
        {formatPrice(price)}
      </s>
    </p>
  );
}
