"use client";

import { useEffect } from "react";
import { logError } from "@/lib/logger";
import { Button } from "@/components/ui/Button/Button";
import styles from "./_styles/status.module.scss";

export default function ErrorBoundary({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => logError("ui:error-boundary", error), [error]);

  return (
    <div className={`container ${styles.status}`} role="alert">
      <span className={styles.code}>Oops</span>
      <h1>Something glitched</h1>
      <p>Probably too many students hitting refresh at once. Try again.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
