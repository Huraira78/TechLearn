import { Faq } from "@/components/feature/landing/Faq";
import { Hero } from "@/components/feature/landing/Hero";
import { QrSection } from "@/components/feature/landing/QrSection";
import { Testimonials } from "@/components/feature/landing/Testimonials";
import { TrendingStrip } from "@/components/feature/landing/TrendingStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrendingStrip />
      <Testimonials />
      <QrSection />
      <Faq />
    </>
  );
}
