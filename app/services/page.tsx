import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  Code2,
  Compass,
  FileText,
  Globe,
  Rocket,
  Search,
  Server,
  Smartphone,
  Workflow,
} from "lucide-react";
import { ServiceAutomation } from "@/components/art/ServiceAutomation";
import { ServiceConversion } from "@/components/art/ServiceConversion";
import { ServicePlatform } from "@/components/art/ServicePlatform";
import { CtaBand } from "@/components/sections/CtaBand";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ArrowCircle } from "@/components/ui/ArrowCircle";
import { Card } from "@/components/ui/Card";
import { CenteredPageHeader } from "@/components/ui/CenteredPageHeader";
import { IconBadge } from "@/components/ui/IconBadge";
import { LazyMarquee } from "@/components/ui/LazyMarquee";
import { PillEyebrow } from "@/components/ui/PillEyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";
import { servicesContent } from "@/content/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: servicesContent.metadataTitle,
  description: homeContent.services.intro,
  path: "/services",
});

const serviceArt = {
  "conversion-engine": ServiceConversion,
  "business-automation": ServiceAutomation,
  "digital-platforms": ServicePlatform,
} as const;

const capabilityIcons = [Globe, Smartphone, FileText, Bot, Server, Workflow];
const processIcons = [Search, Compass, Code2, Rocket];

export default function ServicesPage() {
  const { services, capabilities } = homeContent;

  return (
    <>
      <CenteredPageHeader
        badge={services.eyebrow}
        titleLineOne="Solutions for"
        titleLineTwo="ambitious businesses"
        introduction={services.intro}
      />

      <Section aria-label={servicesContent.ariaLabels.services} tone="alt">
        <div className="grid auto-rows-fr items-stretch gap-5 lg:grid-cols-3">
          {services.solutions.map((solution, index) => {
            const Illustration = serviceArt[solution.slug];
            return (
              <Reveal
                className="h-full"
                delay={index * 0.06}
                key={solution.slug}
              >
                <Link
                  aria-label={`Explore ${solution.name}`}
                  className="group block h-full rounded-lg focus-visible:outline-offset-4"
                  href={`/services/${solution.slug}`}
                >
                  <Card className="flex h-full flex-col p-5 sm:p-6">
                    <div className="mb-6 flex h-44 items-center justify-center overflow-hidden rounded-md border border-line bg-bg p-4">
                      <Illustration className="!h-full max-h-full w-full" />
                    </div>
                    <p className="text-small font-semibold text-brand">
                      {solution.number}
                    </p>
                    <p className="mt-2 text-body font-semibold">
                      {solution.name}
                    </p>
                    <h2 className="mt-3 font-body text-h3 font-bold tracking-[-0.02em]">
                      {solution.promise}
                    </h2>
                    <p className="mt-3 text-body leading-relaxed text-muted">
                      {solution.scope}
                    </p>
                    <div className="mt-auto border-t border-line pt-5">
                      <p className="text-small font-semibold text-muted">
                        {services.bestForLabel}
                      </p>
                      <p className="mt-2 min-h-[4.8rem] text-body leading-relaxed">
                        {solution.bestFor}
                      </p>
                      <span className="mt-6 inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full border border-line px-4 py-2 text-small font-semibold text-brand transition-colors group-hover:border-brand group-hover:text-fg">
                        Explore solution
                        <ArrowCircle className="!bg-brand/10 !text-brand" />
                      </span>
                    </div>
                  </Card>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section
        aria-label={servicesContent.comparison.title}
        title={servicesContent.comparison.title}
        tone="base"
      >
        <div className="hidden md:block">
          <Card className="services-comparison-surface overflow-x-auto !p-0">
            <table className="w-full min-w-[640px] table-fixed border-collapse text-left">
              <thead>
                <tr>
                  <th className="w-[20%] border-b border-line p-6 text-small font-semibold" />
                  {servicesContent.services.map((service) => (
                    <th
                      className="border-b border-line p-5 font-body text-h3 font-bold tracking-[-0.02em]"
                      key={service.slug}
                      scope="col"
                    >
                      {service.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    label: servicesContent.comparison.rowLabels[1],
                    values: servicesContent.services.map((service) =>
                      service.deliverables.join(", "),
                    ),
                  },
                  {
                    label: servicesContent.comparison.rowLabels[2],
                    values: servicesContent.services.map(
                      (service) => service.goodFirstStep,
                    ),
                  },
                ].map((row) => (
                  <tr key={row.label}>
                    <th
                      className="border-b border-line p-6 text-small font-semibold"
                      scope="row"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td
                        className="border-b border-line p-5 align-top text-body leading-relaxed text-muted"
                        key={servicesContent.services[index].slug}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th className="p-6" scope="row" />
                  {servicesContent.services.map((service) => (
                    <td className="p-5" key={service.slug}>
                      <Link
                        className="font-semibold text-brand underline-offset-4 hover:underline"
                        href={`/services/${service.slug}`}
                      >
                        {servicesContent.comparison.linkLabel} →
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </Card>
        </div>
        <div className="grid gap-4 md:hidden">
          {servicesContent.services.map((service) => (
            <Card
              className="services-comparison-surface p-5 sm:p-6"
              key={service.slug}
            >
              <h3 className="font-body text-h3 font-bold tracking-[-0.02em]">
                {service.name}
              </h3>
              {[
                {
                  label: servicesContent.comparison.rowLabels[1],
                  value: service.deliverables.join(", "),
                },
                {
                  label: servicesContent.comparison.rowLabels[2],
                  value: service.goodFirstStep,
                },
              ].map((row) => (
                <div className="mt-4 border-t border-line pt-4" key={row.label}>
                  <p className="text-small font-semibold">{row.label}</p>
                  <p className="mt-2 text-body leading-relaxed text-muted">
                    {row.value}
                  </p>
                </div>
              ))}
              <Link
                className="mt-5 inline-block font-semibold text-brand underline-offset-4 hover:underline"
                href={`/services/${service.slug}`}
              >
                {servicesContent.comparison.linkLabel} →
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        aria-label={capabilities.eyebrow}
        eyebrow={capabilities.eyebrow}
        eyebrowPill
        title={capabilities.title}
        tone="alt"
      >
        <div className="grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.rows.map((capability, index) => {
            const Icon = capabilityIcons[index];
            return (
              <Reveal
                className="h-full"
                delay={index * 0.04}
                key={capability.name}
              >
                <Card className="h-full p-6 sm:p-7">
                  <IconBadge icon={Icon} />
                  <h3 className="mt-4 font-body text-h3 font-bold tracking-[-0.02em]">
                    {capability.name}
                  </h3>
                  <p className="mt-2 text-body leading-relaxed text-muted">
                    {capability.benefit}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section
        aria-label={homeContent.process.eyebrow}
        eyebrow={homeContent.process.eyebrow}
        eyebrowPill
        title={homeContent.process.title}
        tone="base"
      >
        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {homeContent.process.steps.map((step, index) => {
            const Icon = processIcons[index];
            return (
              <Reveal
                className="relative z-10 flex items-start gap-4 before:absolute before:bottom-[-3.75rem] before:left-7 before:top-14 before:w-px before:bg-line last:before:hidden md:flex-col md:items-start md:gap-0 md:before:hidden lg:after:absolute lg:after:left-7 lg:after:right-[-3.75rem] lg:after:top-7 lg:after:z-0 lg:after:h-px lg:after:bg-line lg:last:after:hidden"
                delay={index * 0.06}
                key={step.number}
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-brand">
                  <Icon aria-hidden="true" size={24} />
                </div>
                <div className="min-w-0 pt-1 md:w-full md:pt-4">
                  <p className="font-body text-small font-bold text-brand">
                    {step.number}
                  </p>
                  <h3 className="mt-1 font-body text-h3 font-bold tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section
        aria-label={homeContent.technologies.title}
        className="overflow-hidden !py-8 md:!py-12 lg:!py-14"
        fullBleedContent
        title={homeContent.technologies.title}
        tone="alt"
      >
        <LazyMarquee static />
      </Section>

      <Section aria-label={homeContent.faq.eyebrow} tone="base">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="mb-4">
              <PillEyebrow>{homeContent.faq.eyebrow}</PillEyebrow>
            </div>
            <h2 className="font-body text-h2 font-bold tracking-[-0.02em]">
              {homeContent.faq.title}
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <FAQAccordion className="grid gap-3" items={homeContent.faq.items} />
          </div>
        </div>
      </Section>
      <div className="home-page-panels">
        <CtaBand
          title={servicesContent.cta.title}
          text={servicesContent.cta.text}
          buttonLabel={servicesContent.cta.buttonLabel}
          secondaryButtonLabel="See our portfolio"
          secondaryHref="/portfolio"
        />
      </div>
    </>
  );
}
