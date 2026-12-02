import Link from "next/link";
import { Zap } from "lucide-react";
import { ROUTES, SITE } from "@/lib/constants";
import { ThemeToggle } from "@/components/ui/ThemeToggle/ThemeToggle";
import styles from "./Header.module.scss";

const NAV = [
  { href: ROUTES.store, label: "Store" },
  { href: `${ROUTES.home}#drop`, label: "Tonight's drop" },
  { href: `${ROUTES.home}#faq`, label: "FAQ" },
] as const;

export function Header({ actions }: { actions?: React.ReactNode }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href={ROUTES.home} className={styles.logo} aria-label={`${SITE.name} home`}>
          <span className={styles.mark} aria-hidden>
            <Zap size={18} strokeWidth={3} />
          </span>
          {SITE.name}
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <ThemeToggle />
          {actions}
        </div>
      </div>
    </header>
  );
}
