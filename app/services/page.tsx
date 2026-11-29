import type { Metadata } from "next";
import { Eye, FileText, Gauge, KeyRound, Mail, Smartphone } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { FAQSection } from "@/components/sections/FAQSection";
import { ServicesExplorer } from "@/components/sections/ServicesExplorer";
import { IconBadge } from "@/components/ui/IconBadge";
import { PillEyebrow } from "@/components/ui/PillEyebrow";
import { Section } from "@/components/ui/Section";
import { servicesPage } from "@/content/services";
import { createPageMetadata } from "@/lib/metadata";

const inclusionIcons = [FileText, Eye, Smartphone, Gauge, KeyRound, Mail];

export const metadata: Metadata = createPageMetadata({
  title: `${servicesPage.header.titlePlain} ${servicesPage.header.titleHighlight}`,
  description: servicesPage.header.subtext,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <header className="relative overflow-hidden border-b border-accent/25 bg-band/22 pb-16 pt-[calc(72px+40px)] text-center md:pb-24 md:pt-[calc(var(--navbar-bottom,72px)+48px)]">
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <PillEyebrow className="!text-small">
            {servicesPage.header.eyebrow}
          </PillEyebrow>
          <h1 className="mx-auto mt-6 max-w-3xl font-body text-display-xl font-extrabold tracking-[-0.04em]">
            <span className="block text-fg">
              {servicesPage.header.titlePlain}
            </span>
            <span className="block text-highlight">
              {servicesPage.header.titleHighlight}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-[56ch] [text-wrap:balance] text-body leading-relaxed text-muted">
            {servicesPage.header.subtext}
          </p>
        </div>
      </header>

      <Section aria-label={servicesPage.solutionsIntro.title} tone="base">
        <div className="mb-8 md:mb-10">
          <div className="mb-3">
            <PillEyebrow className="!text-small">
              {servicesPage.solutionsIntro.eyebrow}
            </PillEyebrow>
          </div>
          <h2 className="font-body text-h2 font-bold tracking-[-0.02em]">
            {servicesPage.solutionsIntro.title}
          </h2>
        </div>
        <ServicesExplorer />
      </Section>

      <Section aria-label={servicesPage.process.title} tone="alt">
        <div className="grid gap-10 lg:grid-cols-[0.35fr_0.65fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-3">
              <PillEyebrow className="!text-small">
                {servicesPage.process.eyebrow}
              </PillEyebrow>
            </div>
            <h2 className="font-body text-h2 font-bold tracking-[-0.02em]">
              {servicesPage.process.title}
            </h2>
            <p className="mt-4 text-body leading-relaxed text-fg">
              {servicesPage.process.intro}
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-5 w-px bg-line"
            />
            <ol>
              {servicesPage.process.steps.map((step) => (
                <li
                  className="relative border-b border-line py-9 first:pt-0 last:border-b-0 last:pb-0"
                  key={step.number}
                >
                  <div className="flex items-start gap-5">
                    <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-bg-alt font-body text-small font-bold text-brand">
                      {step.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-body text-h3 font-bold tracking-[-0.02em]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-body leading-relaxed text-fg">
                        {step.summary}
                      </p>
                      <dl className="mt-6 grid gap-5 md:grid-cols-3">
                        <div>
                          <dt className="text-small font-semibold uppercase tracking-wide text-brand">
                            We do
                          </dt>
                          <dd className="mt-2 text-body leading-relaxed text-fg">
                            {step.weDo}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-small font-semibold uppercase tracking-wide text-brand">
                            You get
                          </dt>
                          <dd className="mt-2 text-body leading-relaxed text-fg">
                            {step.youGet}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-small font-semibold uppercase tracking-wide text-brand">
                            We need from you
                          </dt>
                          <dd className="mt-2 text-body leading-relaxed text-fg">
                            {step.weNeed}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section aria-label={servicesPage.includes.title} tone="base">
        <div className="rounded-lg bg-band p-5 text-band-fg sm:p-8 lg:p-10">
          <div className="max-w-3xl">
            <div className="mb-3">
              <PillEyebrow className="!border-band-fg/30 !bg-band-fg/10 !text-band-fg !text-small">
                {servicesPage.includes.eyebrow}
              </PillEyebrow>
            </div>
            <h2 className="font-body text-h2 font-bold tracking-[-0.02em]">
              {servicesPage.includes.title}
            </h2>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
            {servicesPage.includes.items.map((item, index) => {
              const Icon = inclusionIcons[index];

              return (
                <article
                  className="border-t border-band-fg/25 pt-5"
                  key={item.title}
                >
                  <IconBadge
                    className="!h-11 !w-11 !border-band-fg/30 !bg-transparent !text-accent"
                    icon={Icon}
                    size="large"
                  />
                  <h3 className="mt-4 font-body text-h3 font-bold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-body leading-relaxed text-band-fg">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      <div className="home-page-panels">
        <FAQSection
          eyebrow={servicesPage.faq.eyebrow}
          eyebrowClassName="!text-small"
          items={servicesPage.faq.items.map(({ q, a }) => ({
            question: q,
            answer: a,
          }))}
          title={servicesPage.faq.title}
        />
      </div>

      <div className="home-page-panels">
        <CtaBand
          buttonLabel={servicesPage.closing.primary}
          eyebrowClassName="!text-small"
          secondaryButtonLabel={servicesPage.closing.secondary}
          secondaryHref="/portfolio"
          text={servicesPage.closing.subtext}
          title={servicesPage.closing.title}
        />
      </div>
    </>
  );
}
