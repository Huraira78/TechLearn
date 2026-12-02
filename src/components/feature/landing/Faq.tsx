import { Accordion } from "@/components/ui/Accordion/Accordion";
import { FAQS } from "@/data/faqs";

export function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <h2 id="faq-title" style={{ marginBottom: "var(--space-5)" }}>
          FAQ
        </h2>
        <Accordion items={FAQS} />
      </div>
    </section>
  );
}
