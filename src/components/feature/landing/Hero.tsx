import Image from "next/image";
import { ArrowRight, Flame } from "lucide-react";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { Countdown } from "@/components/ui/Countdown/Countdown";
import { ROUTES } from "@/lib/constants";
import { WaitlistForm } from "./WaitlistForm";
import styles from "./Hero.module.scss";

export function Hero() {
  return (
    <section className={styles.hero} id="drop" aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Badge tone="hot">
            <Flame size={14} aria-hidden /> Tonight&apos;s drop · 8pm
          </Badge>
          <h1 id="hero-title" className={styles.title}>
            Student deals that <span className={styles.highlight}>drop</span> tonight.
          </h1>
          <p className={styles.lede}>
            Limited runs of tech, study gear, dorm upgrades and merch at up to 60% off. When
            they&apos;re gone, they&apos;re gone.
          </p>
          <Countdown />
          <WaitlistForm />
          <Button href={ROUTES.store} variant="ghost">
            Shop live deals <ArrowRight size={18} aria-hidden />
          </Button>
        </div>
        <div className={styles.visual}>
          <Image
            src="/products/hoodie.svg"
            alt="The limited CampusDrop hoodie, tonight's headline drop"
            width={520}
            height={520}
            priority
            sizes="(min-width: 1024px) 480px, 80vw"
            className={styles.image}
          />
          <div className={styles.sticker} aria-hidden>
            Only 200 made
          </div>
        </div>
      </div>
    </section>
  );
}
