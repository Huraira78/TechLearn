import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import styles from "./Testimonials.module.scss";

export function Testimonials() {
  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title">Students are already saving</h2>
        <p className={styles.stat}>
          <strong>12,400+</strong> students · <strong>$310k</strong> saved this semester
        </p>
        <ul role="list" className={styles.grid}>
          {TESTIMONIALS.map((t) => (
            <li key={t.name} className={styles.card}>
              <Quote aria-hidden className={styles.icon} />
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <p className={styles.who}>
                <strong>{t.name}</strong>
                <span>{t.school}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
