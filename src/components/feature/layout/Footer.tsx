import Link from "next/link";
import { ROUTES, SITE } from "@/lib/constants";
import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.brand}>{SITE.name}</p>
          <p className={styles.muted}>{SITE.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul role="list" className={styles.links}>
            <li>
              <Link href={ROUTES.store}>Store</Link>
            </li>
            <li>
              <Link href={`${ROUTES.home}#faq`}>FAQ</Link>
            </li>
            <li>
              <a
                href="https://github.com/Huraira78/TechLearn"
                rel="noopener noreferrer"
                target="_blank"
              >
                Source on GitHub
              </a>
            </li>
          </ul>
        </nav>
        <p className={styles.note}>
          Demo store built live with Claude Code. Payments run in test mode and nothing ships.
        </p>
      </div>
    </footer>
  );
}
