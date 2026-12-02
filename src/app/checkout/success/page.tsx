import type { Metadata } from "next";
import { PartyPopper } from "lucide-react";
import { ClearCartOnMount } from "@/components/feature/checkout/ClearCartOnMount";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { DEMO_PARAM, ROUTES } from "@/lib/constants";
import styles from "./success.module.scss";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function SuccessPage({ searchParams }: { searchParams: SearchParams }) {
  const isDemo = (await searchParams)[DEMO_PARAM] === "1";
  return (
    <div className={`container ${styles.success}`}>
      <ClearCartOnMount />
      <span className={styles.icon} aria-hidden>
        <PartyPopper size={40} />
      </span>
      {isDemo ? (
        <Badge tone="neutral">Demo checkout, no payment taken</Badge>
      ) : (
        <Badge tone="accent">Stripe test mode</Badge>
      )}
      <h1>You secured the drop! 🎉</h1>
      <p>
        Your order is confirmed. In a real launch you&apos;d get a pickup code by email in a minute.
      </p>
      <Button href={ROUTES.store}>Keep shopping</Button>
    </div>
  );
}
