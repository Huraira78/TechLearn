import { ChevronDown } from "lucide-react";
import styles from "./Accordion.module.scss";

interface Item {
  question: string;
  answer: string;
}

/** Accessible accordion built on native <details>, so it works with no JavaScript. */
export function Accordion({ items }: { items: readonly Item[] }) {
  return (
    <div className={styles.accordion}>
      {items.map((item) => (
        <details key={item.question} className={styles.item}>
          <summary className={styles.summary}>
            {item.question}
            <ChevronDown aria-hidden size={20} className={styles.icon} />
          </summary>
          <p className={styles.answer}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
