"use client";

import { Button } from "@/components/ui/Button/Button";
import styles from "./_styles/status.module.scss";

export default function ErrorBoundary({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className={`container ${styles.status}`} role="alert">
      <span className={styles.code}>Oops</span>
      <h1>Something glitched</h1>
      <p>Probably too many students hitting refresh at once. Try again.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
