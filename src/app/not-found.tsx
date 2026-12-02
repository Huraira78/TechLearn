import { Button } from "@/components/ui/Button/Button";
import { ROUTES } from "@/lib/constants";
import styles from "./_styles/status.module.scss";

export default function NotFound() {
  return (
    <div className={`container ${styles.status}`}>
      <span className={styles.code}>404</span>
      <h1>This drop doesn&apos;t exist</h1>
      <p>It may have sold out, or the link is wrong. The store has plenty more.</p>
      <Button href={ROUTES.store}>Browse the store</Button>
    </div>
  );
}
