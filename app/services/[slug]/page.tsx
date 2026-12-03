import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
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
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import {
  DeliverableMiniVisual,
  type DeliverableVisualType,
} from "@/components/sections/DeliverableMiniVisual";
import { FAQSection } from "@/components/sections/FAQSection";
import { ServiceStage } from "@/components/sections/ServiceStage";
import { SolutionJourney } from "@/components/sections/SolutionJourney";
import { StickySolutionCta } from "@/components/sections/StickySolutionCta";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { DeviceFrame } from "@/components/work/DeviceFrame";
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

const deliverableVisuals: Record<
  ServiceSlug,
  readonly DeliverableVisualType[]
> = {
  "conversion-engine": ["form", "search", "inbox", "bars"],
  "business-automation": ["dashboard", "nodes", "bars", "notification"],
  "digital-platforms": ["phone", "dashboard", "nodes", "notification"],
};

const firstStepIcons = [ClipboardCheck, Check, Users] as const;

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
  const faqItems = [
    ...solution.faqExtra.map(({ q, a }) => ({
      question: q,
      answer: a,
    })),
    ...servicesPage.faq.items
      .filter(
        ({ q }) =>
          q === "How is a project priced?" ||
          q === "Who owns the code and accounts?",
      )
      .map(({ q, a }) => ({
        question: q,
        answer: a,
      })),
  ];
  const heroProject = proofProjects[0];
  const [accentWord, ...titleWords] = solution.name.split(" ");

  return (
    <>
      <Section
        aria-label={solution.name}
        className="!pt-[calc(var(--navbar-bottom,72px)+2.5rem)] md:!pt-[calc(var(--navbar-bottom,72px)+3rem)]"
        id="solution-hero"
        tone="alt"
      >
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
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
            <h1 className="mt-4 max-w-[18ch] font-body text-[clamp(2.75rem,6vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              <span className="text-highlight">{accentWord}</span>
              {titleWords.length > 0 ? ` ${titleWords.join(" ")}` : null}
            </h1>
            <p className="mt-5 max-w-[60ch] text-[18px] leading-relaxed text-muted">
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
          </div>
          {heroProject?.images?.cover ? (
            <div className="relative aspect-[16/10] min-w-0 overflow-visible rounded-lg bg-bg-raised [container-type:size]">
              <div
                aria-hidden="true"
                className="dot-grid absolute inset-0 opacity-80"
              />
              <Link
                aria-label={`View ${heroProject.name} project`}
                className="group absolute inset-0 rounded-lg focus-visible:outline-offset-4"
                href={`/portfolio/${heroProject.slug}`}
                prefetch={false}
              >
                <div className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                  <DeviceFrame
                    device="laptop"
                    mobileAlt={`${heroProject.name} on mobile`}
                    mobileImage={
                      heroProject.images.mobile ?? heroProject.images.cover
                    }
                  >
                    <Image
                      alt={`${heroProject.name} cover`}
                      className="h-full w-full object-cover object-top"
                      fill
                      priority
                      sizes="(min-width: 1024px) 45vw, (min-width: 768px) 50vw, 90vw"
                      src={heroProject.images.cover}
                    />
                  </DeviceFrame>
                </div>
              </Link>
            </div>
          ) : (
            <ServiceStage
              className="min-h-[280px] md:min-h-[360px]"
              serviceName={solution.name}
            />
          )}
        </div>
      </Section>

      <Section aria-label="Solution overview" className="!py-0" tone="raised">
        <div className="grid border-y border-line md:grid-cols-2">
          <div className="border-b border-line py-4 md:border-b-0 md:border-r md:pr-8">
            <p className="text-small font-semibold">Best for</p>
            <p className="mt-1 text-body leading-relaxed text-muted">
              {solution.bestFor}
            </p>
          </div>
          <div className="py-4 md:pl-8">
            <p className="text-small font-semibold">Starts with</p>
            <p className="mt-1 text-body leading-relaxed text-muted">
              {solution.firstStep}
            </p>
          </div>
          {proofProjects.length > 0 ? (
            <div className="border-t border-line py-3 md:col-span-2">
              <p className="text-small font-semibold">
                {servicesPage.proofLabel}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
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
      </Section>

      <Section
        aria-label="The problem"
        className="!pb-6 md:!pb-8"
        tone="base"
      >
        <p className="text-eyebrow font-semibold uppercase tracking-wide text-brand">
          The problem
        </p>
        <h2 className="mt-4 max-w-[30ch] font-body text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.03em]">
          {solution.problem}
        </h2>
        <div className="mt-8 grid gap-4 rounded-lg border border-line bg-bg-raised p-4 sm:p-6 md:grid-cols-2">
          <div className="p-2 sm:p-3">
            <h3 className="font-body text-h3 font-bold tracking-[-0.02em]">
              Today
            </h3>
            <ul className="mt-5 space-y-4">
              {solution.signs.map((sign) => (
                <li className="flex items-start gap-3" key={sign}>
                  <IconBadge
                    className="!h-8 !w-8 !rounded-full !text-muted"
                    icon={X}
                    iconSize={16}
                  />
                  <span className="pt-1 text-body leading-relaxed text-muted">
                    {sign}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-brand bg-card p-5 sm:p-6">
            <h3 className="font-body text-h3 font-bold tracking-[-0.02em]">
              With {solution.name}
            </h3>
            <ul className="mt-5 space-y-4">
              {solution.after.map((item) => (
                <li className="flex items-start gap-3" key={item}>
                  <IconBadge
                    className="!h-8 !w-8 !rounded-full !text-brand"
                    icon={Check}
                    iconSize={16}
                  />
                  <span className="pt-1 text-body leading-relaxed text-brand">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        aria-label="How it works"
        eyebrow="How it works"
        title={solution.journeyTitle}
        tone="alt"
      >
        <SolutionJourney
          solutionName={solution.name}
          steps={solution.journey}
        />
      </Section>

      <Section
        aria-label="What's included"
        eyebrow="What's included"
        title="What you get"
        tone="alt"
      >
        <div className="grid gap-4 lg:auto-rows-[minmax(14rem,1fr)] lg:grid-cols-12">
          {solution.includes.map((item, index) => {
            const Icon = deliverableIcons[service.slug][index];
            const visualType = deliverableVisuals[service.slug][index];

            if (!Icon || !visualType) {
              throw new Error(
                `Missing deliverable presentation for "${service.slug}" at index ${index}.`,
              );
            }

            return (
              <div
                className={
                  index === 0
                    ? "lg:col-span-7 lg:row-span-2"
                    : index === 1
                      ? "lg:col-span-5"
                      : index === 2
                        ? "lg:col-span-2"
                        : "lg:col-span-3"
                }
                key={item}
              >
                <Card className="relative flex h-full flex-col overflow-hidden p-5 sm:p-6 lg:p-7">
                  <div className="relative z-10 pb-16">
                    <IconBadge icon={Icon} />
                    <h3 className="mt-5 font-body text-[20px] font-bold leading-snug tracking-[-0.02em]">
                      {item}
                    </h3>
                    <p className="mt-3 text-body leading-relaxed text-muted">
                      {solution.includesDetail[index]}
                    </p>
                  </div>
                  <DeliverableMiniVisual type={visualType} />
                </Card>
              </div>
            );
          })}
        </div>
      </Section>

      <Section aria-label="Where we start" tone="base">
        <div className="rounded-[clamp(1.5rem,3vw,2.5rem)] bg-band p-5 text-band-fg sm:p-8 lg:p-10">
          <div className="max-w-3xl">
            <p className="text-eyebrow font-semibold uppercase tracking-wide text-band-fg">
              Where we start
            </p>
            <h2 className="mt-3 font-body text-h2 font-bold tracking-[-0.02em]">
              Start with a conversation
            </h2>
            <p className="mt-3 text-body font-medium leading-relaxed text-band-fg">
              {solution.firstStep}
            </p>
          </div>
          <div className="mt-7 grid gap-3 md:grid-cols-3 md:gap-4">
            {(
              [
                ["We do", solution.firstStepDetail.we, firstStepIcons[0]],
                ["You get", solution.firstStepDetail.get, firstStepIcons[1]],
                [
                  "We need from you",
                  solution.firstStepDetail.need,
                  firstStepIcons[2],
                ],
              ] as const
            ).map(([label, items, Icon]) => (
              <Card
                className="border-band-fg/20 bg-band-fg/8 p-5 hover:!translate-y-0 hover:!border-band-fg/30 sm:p-6"
                key={label}
              >
                <IconBadge
                  className="!border-band-fg/25 !bg-transparent !text-accent"
                  icon={Icon}
                />
                <h3 className="mt-4 font-body text-h3 font-bold tracking-[-0.02em]">
                  {label}
                </h3>
                <ul className="mt-3 space-y-2 text-[16px] leading-relaxed text-band-fg">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center">
            <Button
              className="w-full !rounded-full md:w-auto"
              href="/contact"
            >
              Book a discovery call
            </Button>
            <Link
              className="inline-flex min-h-11 items-center font-semibold text-band-fg underline-offset-4 hover:underline focus-visible:outline-offset-4 md:px-4"
              href="/services#how-we-work"
            >
              See how we work
            </Link>
          </div>
        </div>
      </Section>

      {proofProjects.length > 0 ? (
        <Section
          aria-label={servicesPage.proofLabel}
          title={servicesPage.proofLabel}
          tone="alt"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {proofProjects.map((project, index) => (
              <div
                className={
                  proofProjects.length === 3 && index === 0
                    ? "md:col-span-2"
                    : ""
                }
                key={project.slug}
              >
                <ProjectCard
                  index={index}
                  project={project}
                  variant={project.images?.cover ? "feature" : "compact"}
                />
              </div>
            ))}
          </div>
          <div className="mt-7">
            <Link
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-offset-4"
              href="/portfolio"
            >
              View all projects
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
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
              <Card className="flex h-full min-h-56 items-start justify-between gap-5 p-6 sm:p-8">
                <div className="flex h-full min-w-0 flex-col">
                  <p className="font-body text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.04em] text-highlight">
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
                  className="mt-1 shrink-0 text-brand transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={22}
                />
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <div className="home-page-panels">
        <FAQSection
          eyebrow={servicesPage.faq.eyebrow}
          items={faqItems}
          title={servicesPage.faq.title}
        />
      </div>

      <div className="home-page-panels" id="solution-closing">
        <CtaBand
          buttonLabel={servicesPage.closing.primary}
          secondaryButtonLabel={servicesPage.closing.secondary}
          secondaryHref="/portfolio"
          stackActionsOnMobile
          text={servicesPage.closing.subtext}
          title={servicesPage.closing.title}
        />
      </div>
      <StickySolutionCta />
    </>
  );
}
