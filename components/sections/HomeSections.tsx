import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FAQSection } from "@/components/sections/FAQSection";
import { HomeScrollReveal } from "@/components/sections/HomeScrollReveal";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { serviceIcons } from "@/components/ui/serviceIcons";
import { homeContent } from "@/content/home";

const FeaturedWork = dynamic(
  () =>
    import("@/components/sections/FeaturedWork").then(
      (module) => module.FeaturedWork,
    ),
  { loading: () => <div aria-hidden="true" className="min-h-24 bg-card" /> },
);

export function HomeSections() {
  const { services, process, faq } = homeContent;

  return (
    <>
      <Section
        aria-label={services.eyebrow}
        eyebrow={services.eyebrow}
        title={services.title}
        titleContent={
          <HomeScrollReveal
            as="span"
            className="text-balance xl:whitespace-nowrap"
          >
            {services.title}
          </HomeScrollReveal>
        }
        tone="alt"
      >
        <div className="grid auto-rows-fr items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.solutions.map((solution, index) => {
            const Icon = serviceIcons[solution.slug];

            return (
              <HomeScrollReveal
                className="h-full"
                delay={index * 0.08}
                key={solution.slug}
              >
                <Link
                  aria-label={`Learn more about ${solution.name}`}
                  className="group block h-full rounded-2xl focus-visible:outline-offset-4"
                  href={`/services/${solution.slug}`}
                >
                  <Card className="service-card flex h-full flex-col rounded-2xl border-line p-5 sm:p-6">
                    <div className="mb-5 flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-fg">
                      <Icon
                        aria-hidden="true"
                        className="service-card-icon"
                        data-service-icon={solution.slug}
                        size={22}
                      />
                    </div>
                    <h3 className="font-body text-xl font-bold tracking-[-0.02em]">
                      {solution.name}
                    </h3>
                    <p className="mt-2 text-small leading-relaxed text-muted">
                      {solution.shortDescription}
                    </p>
                    <ul className="mt-4 grid gap-2">
                      {solution.points.map((point) => (
                        <li
                          className="flex items-start gap-2 text-small leading-relaxed"
                          key={point}
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-brand"
                            size={16}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-small font-semibold text-brand">
                      {services.cardAction}
                      <ArrowRight
                        aria-hidden="true"
                        className="service-card-arrow"
                        size={16}
                      />
                    </span>
                  </Card>
                </Link>
              </HomeScrollReveal>
            );
          })}
        </div>
      </Section>

      <FeaturedWork />

      <Section
        aria-label={process.eyebrow}
        eyebrow={process.eyebrow}
        title={process.title}
        tone="raised"
      >
        <ProcessSteps steps={process.steps} />
      </Section>

      <FAQSection items={faq.items} />
    </>
  );
}
