import { Smartphone } from "lucide-react";
import { siteUrl } from "@/lib/env";
import { QrCode } from "./QrCode";
import styles from "./QrSection.module.scss";

export function QrSection() {
  return (
    <section className="section" aria-labelledby="qr-title">
      <div className={`container ${styles.panel}`}>
        <div className={styles.copy}>
          <h2 id="qr-title">
            <Smartphone aria-hidden /> Open it on your phone
          </h2>
          <p>
            Scan the code to open the live store. Add something to your cart and try the checkout.
          </p>
          <a href={siteUrl} className={styles.url}>
            {siteUrl.replace(/^https?:\/\//, "")}
          </a>
        </div>
        <div className={styles.qr}>
          <QrCode value={siteUrl} />
        </div>
      </div>
    </section>
  );
}
