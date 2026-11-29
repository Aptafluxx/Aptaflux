import type { Metadata } from "next";
import type { ComponentType } from "react";
import {
  Check,
  Eye,
  FileText,
  Gauge,
  KeyRound,
  Mail,
  Smartphone,
} from "lucide-react";
import { ServiceAutomation } from "@/components/art/ServiceAutomation";
import { ServiceConversion } from "@/components/art/ServiceConversion";
import { ServicePlatform } from "@/components/art/ServicePlatform";
import { CtaBand } from "@/components/sections/CtaBand";
import { FAQSection } from "@/components/sections/FAQSection";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { IconBadge } from "@/components/ui/IconBadge";
import { PillEyebrow } from "@/components/ui/PillEyebrow";
import { Section } from "@/components/ui/Section";
import { servicesContent, servicesPage } from "@/content/services";
import { work } from "@/content/work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: `${servicesPage.header.titlePlain} ${servicesPage.header.titleHighlight}`,
  description: servicesPage.header.subtext,
  path: "/services",
});

const serviceArt: Record<string, ComponentType<{ className?: string }>> = {
  "Conversion Engine": ServiceConversion,
  "Business Automation System": ServiceAutomation,
  "Digital Operations Platform": ServicePlatform,
};

const inclusionIcons = [FileText, Eye, Smartphone, Gauge, KeyRound, Mail];

export default function ServicesPage() {
  return (
    <>
      <header className="relative overflow-hidden border-b border-accent/25 bg-band/22 pb-16 pt-[calc(72px+40px)] text-center md:pb-24 md:pt-[calc(var(--navbar-bottom,72px)+48px)]">
        <Container className="relative z-10">
          <PillEyebrow>{servicesPage.header.eyebrow}</PillEyebrow>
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
        </Container>
      </header>

      <Section
        aria-label={servicesPage.solutionsIntro.title}
        eyebrow={servicesPage.solutionsIntro.eyebrow}
        eyebrowPill
        title={servicesPage.solutionsIntro.title}
        tone="base"
      >
        <div className="grid gap-6">
          {servicesPage.solutions.map((solution, index) => {
            const Illustration = serviceArt[solution.name];
            const route = servicesContent.services.find(
              (service) => service.name === solution.name,
            );

            if (!route) {
              throw new Error(
                `Missing service page route for "${solution.name}".`,
              );
            }

            const proofProjects = solution.proofTitles.flatMap((title) => {
              const project = work.find((item) => item.name === title);
              return project ? [{ title, slug: project.slug }] : [];
            });
            const textOrder = index % 2 === 0 ? "lg:order-1" : "lg:order-2";
            const artOrder = index % 2 === 0 ? "lg:order-2" : "lg:order-1";

            return (
              <Card
                className="!bg-bg-raised p-5 sm:p-8 lg:p-10"
                key={solution.number}
              >
                <div className="grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-10">
                  <div
                    className={`order-1 flex min-h-48 items-center justify-center overflow-hidden rounded-md border border-line bg-bg p-6 sm:min-h-64 ${artOrder}`}
                  >
                    <Illustration className="!h-full max-h-full w-full" />
                  </div>
                  <div className={`order-2 min-w-0 ${textOrder}`}>
                    <p className="text-small font-semibold text-brand">
                      {solution.number} / {solution.name}
                    </p>
                    <h2 className="mt-3 font-body text-h2 font-bold tracking-[-0.02em]">
                      {solution.headline}
                    </h2>
                    <p className="mt-3 text-body leading-relaxed text-muted">
                      {solution.problem}
                    </p>

                    <div className="mt-6">
                      <p className="text-small font-semibold">Includes</p>
                      <ul className="mt-3 space-y-2">
                        {solution.includes.map((item) => (
                          <li
                            className="flex items-start gap-2 text-body leading-relaxed text-muted"
                            key={item}
                          >
                            <Check
                              aria-hidden="true"
                              className="mt-1 shrink-0 text-brand"
                              size={16}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="border-t border-line pt-3">
                        <p className="text-small font-semibold">Best for</p>
                        <p className="mt-1 text-body leading-relaxed text-muted">
                          {solution.bestFor}
                        </p>
                      </div>
                      <div className="border-t border-line pt-3">
                        <p className="text-small font-semibold">
                          Good first step
                        </p>
                        <p className="mt-1 text-body leading-relaxed text-muted">
                          {solution.firstStep}
                        </p>
                      </div>
                    </div>

                    {proofProjects.length > 0 ? (
                      <div className="mt-6">
                        <p className="text-small font-semibold">
                          {servicesPage.proofLabel}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {proofProjects.map((project) => (
                            <li key={project.slug}>
                              <Button
                                className="!min-h-9 !rounded-full !px-3 !py-1.5"
                                href={`/portfolio/${project.slug}`}
                                variant="ghost"
                              >
                                {project.title}
                              </Button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div className="mt-6">
                      <ArrowButton href={`/services/${route.slug}`}>
                        Explore {solution.name}
                      </ArrowButton>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        aria-label={servicesPage.process.eyebrow}
        eyebrow={servicesPage.process.eyebrow}
        eyebrowPill
        intro={servicesPage.process.intro}
        title={servicesPage.process.title}
        tone="alt"
      >
        <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-11 hidden h-px bg-line lg:block"
          />
          {servicesPage.process.steps.map((step) => (
            <Card
              className="relative z-10 h-full !bg-bg p-5 sm:p-6"
              key={step.number}
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-line bg-bg-raised font-body text-small font-bold text-brand">
                {step.number}
              </span>
              <h3 className="mt-4 font-body text-h3 font-bold tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-2 text-body leading-relaxed text-muted">
                {step.summary}
              </p>
              <dl className="mt-5 space-y-4 border-t border-line pt-4">
                <div>
                  <dt className="text-small font-semibold">We do</dt>
                  <dd className="mt-1 text-body leading-relaxed text-muted">
                    {step.weDo}
                  </dd>
                </div>
                <div>
                  <dt className="text-small font-semibold">You get</dt>
                  <dd className="mt-1 text-body leading-relaxed text-muted">
                    {step.youGet}
                  </dd>
                </div>
                <div>
                  <dt className="text-small font-semibold">
                    We need from you
                  </dt>
                  <dd className="mt-1 text-body leading-relaxed text-muted">
                    {step.weNeed}
                  </dd>
                </div>
              </dl>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        aria-label={servicesPage.includes.eyebrow}
        eyebrow={servicesPage.includes.eyebrow}
        eyebrowPill
        title={servicesPage.includes.title}
        tone="base"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {servicesPage.includes.items.map((item, index) => {
            const Icon = inclusionIcons[index];

            return (
              <Card className="h-full !bg-bg-raised p-5 sm:p-6" key={item.title}>
                <IconBadge icon={Icon} />
                <h3 className="mt-4 font-body text-h3 font-bold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-body leading-relaxed text-muted">
                  {item.text}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      <div className="home-page-panels">
        <FAQSection
          eyebrow={servicesPage.faq.eyebrow}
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
          secondaryButtonLabel={servicesPage.closing.secondary}
          secondaryHref="/portfolio"
          text={servicesPage.closing.subtext}
          title={servicesPage.closing.title}
        />
      </div>
    </>
  );
}
