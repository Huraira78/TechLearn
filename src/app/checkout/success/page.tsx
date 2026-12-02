import type { Metadata } from "next";
import { CircleAlert, PartyPopper } from "lucide-react";
import { ClearCartOnMount } from "@/components/feature/checkout/ClearCartOnMount";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { DEMO_PARAM, ROUTES } from "@/lib/constants";
import { getOrderStatus } from "@/server/services/orderService";
import styles from "../../_styles/status.module.scss";

export const metadata: Metadata = { title: "Order status", robots: { index: false } };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function SuccessPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const sessionId = typeof params.session_id === "string" ? params.session_id : undefined;
  const status = await getOrderStatus(sessionId, params[DEMO_PARAM] === "1");

  if (status === "unconfirmed") {
    return (
      <div className={`container ${styles.status} ${styles.centered}`}>
        <span className={`${styles.icon} ${styles.warn}`} aria-hidden>
          <CircleAlert size={40} />
        </span>
        <h1>We couldn&apos;t confirm that order</h1>
        <p>No payment was found for this link. Your cart is still saved, so you can try again.</p>
        <Button href={ROUTES.store}>Back to the store</Button>
      </div>
    );
  }

  return (
    <div className={`container ${styles.status} ${styles.centered}`}>
      <ClearCartOnMount />
      <span className={styles.icon} aria-hidden>
        <PartyPopper size={40} />
      </span>
      {status === "demo" ? (
        <Badge tone="neutral">Demo checkout, no payment taken</Badge>
      ) : (
        <Badge tone="accent">Paid in Stripe test mode</Badge>
      )}
      <h1>You secured the drop! 🎉</h1>
      <p>
        Your order is confirmed. In a real launch you&apos;d get a pickup code by email in a minute.
      </p>
      <Button href={ROUTES.store}>Keep shopping</Button>
    </div>
  );
}
