"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Card } from "@/components/ui/Card";

export type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  className?: string;
  cardClassName?: string;
  items: readonly FAQItem[];
};

export function FAQAccordion({
  className = "",
  cardClassName = "",
  items,
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={className}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-button-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <Card
            className={`p-5 hover:-translate-y-1 hover:border-brand sm:p-6 ${cardClassName}`}
            key={`${item.question}-${index}`}
          >
            <h3>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-5 text-left font-body text-h3 font-bold tracking-[-0.02em]"
                id={buttonId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                type="button"
              >
                <span>{item.question}</span>
                {isOpen ? <Minus aria-hidden="true" className="shrink-0 text-brand" /> : <Plus aria-hidden="true" className="shrink-0 text-brand" />}
              </button>
            </h3>
            <div
              aria-hidden={!isOpen}
              aria-labelledby={buttonId}
              className="faq-panel"
              data-open={isOpen}
              id={panelId}
              role="region"
            >
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-[65ch] pt-4 text-body leading-relaxed text-muted">
                  {item.answer}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
