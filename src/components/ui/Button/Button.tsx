import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import styles from "./Button.module.scss";

const VARIANTS = { primary: styles.primary, accent: styles.accent, ghost: styles.ghost } as const;
const SIZES = { sm: styles.sm, md: styles.md, lg: styles.lg } as const;

interface BaseProps {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  block?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  Omit<ComponentProps<"button">, keyof BaseProps> & { href?: undefined };
type LinkProps = BaseProps & Omit<ComponentProps<typeof Link>, keyof BaseProps> & { href: string };

/** Button or link styled as a button, depending on whether `href` is provided. */
export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", block = false, className = "", ...rest } = props;
  const cls = [styles.button, VARIANTS[variant], SIZES[size], block ? styles.block : "", className]
    .filter(Boolean)
    .join(" ");

  if (rest.href !== undefined) {
    return <Link {...(rest as LinkProps)} className={cls} />;
  }
  return <button type="button" {...(rest as ButtonProps)} className={cls} />;
}
