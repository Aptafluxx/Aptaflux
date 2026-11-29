import { FAQAccordion, type FAQItem } from "@/components/sections/FAQAccordion";
import { PillEyebrow } from "@/components/ui/PillEyebrow";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";

type FAQSectionProps = {
  items: readonly FAQItem[];
};

export function FAQSection({ items }: FAQSectionProps) {
  const { faq } = homeContent;

  return (
    <Section
      aria-label={faq.eyebrow}
      className="faq-section-panel"
      tone="alt"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="mb-4">
            <PillEyebrow>{faq.eyebrow}</PillEyebrow>
          </div>
          <h2 className="font-body text-h2 font-bold tracking-[-0.02em]">
            {faq.title}
          </h2>
        </div>
        <div className="lg:col-span-8">
          <FAQAccordion
            cardClassName="faq-accordion-card"
            className="grid gap-3"
            items={items}
          />
        </div>
      </div>
    </Section>
  );
}
