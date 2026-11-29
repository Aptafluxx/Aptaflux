import { FAQAccordion, type FAQItem } from "@/components/sections/FAQAccordion";
import { PillEyebrow } from "@/components/ui/PillEyebrow";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";

type FAQSectionProps = {
  eyebrow?: string;
  eyebrowClassName?: string;
  items: readonly FAQItem[];
  title?: string;
};

export function FAQSection({
  eyebrow,
  eyebrowClassName = "",
  items,
  title,
}: FAQSectionProps) {
  const { faq } = homeContent;
  const sectionEyebrow = eyebrow ?? faq.eyebrow;
  const sectionTitle = title ?? faq.title;

  return (
    <Section
      aria-label={sectionEyebrow}
      className="faq-section-panel"
      tone="alt"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="mb-4">
            <PillEyebrow className={eyebrowClassName}>
              {sectionEyebrow}
            </PillEyebrow>
          </div>
          <h2 className="font-body text-h2 font-bold tracking-[-0.02em]">
            {sectionTitle}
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
