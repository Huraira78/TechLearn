import type { ReactNode } from "react";
import styles from "./Badge.module.scss";

const TONES = {
  brand: styles.brand,
  accent: styles.accent,
  hot: styles.hot,
  neutral: styles.neutral,
} as const;

export function Badge({
  tone = "brand",
  children,
}: {
  tone?: keyof typeof TONES;
  children: ReactNode;
}) {
  return <span className={`${styles.badge} ${TONES[tone]}`}>{children}</span>;
}
