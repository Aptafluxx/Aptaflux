import type { Metadata } from "next";
import Link from "next/link";
import {
  BarChart3,
  Bell,
  CalendarCheck,
  ClipboardCheck,
  Gauge,
  LayoutDashboard,
  MousePointerClick,
  Plug,
  Search,
  Smartphone,
  Check,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { FAQSection } from "@/components/sections/FAQSection";
import { ServiceStage } from "@/components/sections/ServiceStage";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { servicesContent, servicesPage } from "@/content/services";
import { serviceNavigation } from "@/content/serviceNavigation";
import { work } from "@/content/work";
import { createPageMetadata } from "@/lib/metadata";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

type ServiceSlug = (typeof servicesContent.services)[number]["slug"];

const deliverableIcons: Record<ServiceSlug, readonly LucideIcon[]> = {
  "conversion-engine": [
    MousePointerClick,
    Search,
    CalendarCheck,
    BarChart3,
  ],
  "business-automation": [ClipboardCheck, Plug, BarChart3, Bell],
  "digital-platforms": [Smartphone, LayoutDashboard, Plug, Gauge],
};

function getSolution(name: string) {
  const solution = servicesPage.solutions.find((item) => item.name === name);

  if (!solution) {
    throw new Error(`Missing service page content for "${name}".`);
  }

  return solution;
}

export function generateStaticParams() {
  return servicesContent.services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  props: ServicePageProps,
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = servicesContent.services.find((item) => item.slug === slug);

  if (!service) {
    return { title: servicesContent.metadataTitle };
  }

  const solution = getSolution(service.name);

  return createPageMetadata({
    title: service.name,
    description: solution.headline,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage(props: ServicePageProps) {
  const { slug } = await props.params;
  const service = servicesContent.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const solution = getSolution(service.name);
  const solutionNumber = String(
    servicesPage.solutions.findIndex((item) => item.name === solution.name) + 1,
  ).padStart(2, "0");
  const relatedServices = servicesContent.services
    .filter((item) => item.slug !== service.slug)
    .map((related) => {
      const navigation = serviceNavigation.find(
        (item) => item.href === `/services/${related.slug}`,
      );

      if (!navigation) {
        throw new Error(
          `Missing service navigation details for "${related.slug}".`,
        );
      }

      return { ...related, tagline: navigation.tagline };
    });
  const proofProjects = solution.proofTitles.flatMap((title) => {
    const project = work.find((item) => item.name === title);
    return project ? [project] : [];
  });
  const [accentWord, ...titleWords] = solution.name.split(" ");

  return (
    <>
      <Section
        aria-label={solution.name}
        className="!pt-[calc(var(--navbar-bottom,72px)+2.5rem)] md:!pt-[calc(var(--navbar-bottom,72px)+3rem)]"
        tone="alt"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] lg:gap-12">
          <div className="min-w-0">
            <div className="mb-5">
              <Breadcrumbs
                current={solution.name}
                parent="Services"
                parentHref="/services"
              />
            </div>
            <p className="text-eyebrow font-semibold uppercase tracking-wide text-brand">
              {solutionNumber} / Solution
            </p>
            <h1 className="mt-4 max-w-[18ch] font-body text-display-xl font-extrabold leading-[1.05] tracking-[-0.04em]">
              <span className="text-highlight">{accentWord}</span>
              {titleWords.length > 0 ? ` ${titleWords.join(" ")}` : null}
            </h1>
            <p className="mt-5 max-w-[60ch] text-body leading-relaxed text-muted">
              {solution.headline}
            </p>
            <div className="mt-6 flex flex-col gap-3 md:flex-row">
              <Button
                className="w-full !rounded-full md:w-auto"
                href="/contact"
              >
                Book a discovery call
              </Button>
              <Button
                className="w-full !rounded-full md:w-auto"
                href="/services"
                variant="ghost"
              >
                All services
              </Button>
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
                        {project.name}
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <Card className="w-full p-5 sm:p-6">
            <h2 className="font-body text-h3 font-bold tracking-[-0.02em]">
              At a glance
            </h2>
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-small font-semibold">Best for</p>
              <p className="mt-2 text-body leading-relaxed text-muted">
                {solution.bestFor}
              </p>
            </div>
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-small font-semibold">Starts with</p>
              <p className="mt-2 text-body leading-relaxed text-muted">
                {solution.firstStep}
              </p>
            </div>
          </Card>
        </div>
      </Section>

      <Section aria-label="The problem" tone="base">
        <div className="grid gap-8 md:grid-cols-2 md:items-center lg:gap-12">
          <div>
            <p className="mb-4 text-eyebrow font-semibold uppercase tracking-wide text-brand">
              The problem
            </p>
            <p className="max-w-[30ch] font-body text-h2 font-semibold leading-tight tracking-[-0.02em]">
              {solution.problem}
            </p>
          </div>
          <Card className="h-full p-5 sm:p-7">
            <h2 className="font-body text-h3 font-bold tracking-[-0.02em]">
              You may recognise this if
            </h2>
            <ul className="mt-5 space-y-4">
              {solution.signs.map((sign) => (
                <li className="flex items-start gap-3" key={sign}>
                  <IconBadge
                    className="!h-7 !w-7 !rounded-full"
                    icon={Check}
                    iconSize={15}
                  />
                  <span className="pt-0.5 text-body leading-relaxed text-muted">
                    {sign}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section
        aria-label="What's included"
        eyebrow="What's included"
        title="What you get"
        tone="alt"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {solution.includes.map((item, index) => {
            const Icon = deliverableIcons[service.slug][index];

            if (!Icon) {
              throw new Error(
                `Missing deliverable icon for "${service.slug}" at index ${index}.`,
              );
            }

            return (
              <Card className="h-full p-5 sm:p-6" key={item}>
                <IconBadge icon={Icon} />
                <h3 className="mt-5 font-body text-h3 font-bold tracking-[-0.02em]">
                  {item}
                </h3>
                <p className="mt-3 text-body leading-relaxed text-muted">
                  {solution.includesDetail[index]}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section aria-label="Where we start" tone="base">
        <Card className="grid gap-8 bg-bg-raised p-5 hover:!translate-y-0 hover:!border-line sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:items-center">
          <div className="min-w-0">
            <p className="text-eyebrow font-semibold uppercase tracking-wide text-brand">
              Where we start
            </p>
            <h2 className="mt-3 font-body text-h2 font-bold leading-tight tracking-[-0.02em]">
              {solution.firstStep}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {(
                [
                  ["We do", solution.firstStepDetail.we],
                  ["You get", solution.firstStepDetail.get],
                  ["We need from you", solution.firstStepDetail.need],
                ] as const
              ).map(([label, items]) => (
                <div key={label}>
                  <h3 className="text-small font-semibold text-brand">
                    {label}
                  </h3>
                  <ul className="mt-2 space-y-2 text-small leading-relaxed text-muted">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link
              className="mt-6 inline-flex min-h-11 items-center font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-offset-4"
              href="/services#how-we-work"
            >
              See how we work
            </Link>
          </div>
          <ServiceStage className="min-h-full" serviceName={solution.name} />
        </Card>
      </Section>

      {proofProjects.length > 0 ? (
        <Section
          aria-label={servicesPage.proofLabel}
          title={servicesPage.proofLabel}
          tone="alt"
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {proofProjects.map((project, index) => (
              <ProjectCard
                index={index}
                key={project.slug}
                project={project}
                variant={project.images?.cover ? "default" : "compact"}
              />
            ))}
          </div>
        </Section>
      ) : null}

      <Section
        aria-label="Related solutions"
        title="Related solutions"
        tone="base"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {relatedServices.map((related) => (
            <Link
              className="group block h-full rounded-lg focus-visible:outline-offset-4"
              href={`/services/${related.slug}`}
              key={related.slug}
            >
              <Card className="flex h-full items-start justify-between gap-5 p-5 sm:p-6">
                <div>
                <p className="text-small font-semibold text-brand">
                  {related.number}
                </p>
                <h3 className="mt-3 font-body text-h3 font-bold tracking-[-0.02em] transition-colors group-hover:text-brand">
                  {related.name}
                </h3>
                <p className="mt-3 text-body leading-relaxed text-muted">
                  {related.tagline}
                </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-brand"
                  size={20}
                />
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <div className="home-page-panels">
        <FAQSection
          eyebrow={servicesPage.faq.eyebrow}
          items={[
            ...solution.faqExtra.map(({ q, a }) => ({
              question: q,
              answer: a,
            })),
            ...servicesPage.faq.items.map(({ q, a }) => ({
              question: q,
              answer: a,
            })),
          ]}
          title={servicesPage.faq.title}
        />
      </div>

      <div className="home-page-panels">
        <CtaBand
          buttonLabel={servicesPage.closing.primary}
          secondaryButtonLabel={servicesPage.closing.secondary}
          secondaryHref="/portfolio"
          stackActionsOnMobile
          text={servicesPage.closing.subtext}
          title={servicesPage.closing.title}
        />
      </div>
    </>
  );
}
