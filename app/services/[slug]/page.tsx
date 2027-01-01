import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarCheck,
  ClipboardCheck,
  LayoutDashboard,
  MousePointerClick,
  Plug,
  Search,
  Smartphone,
  Check,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { HeroBackdrop } from "@/components/art/HeroBackdrop";
import { CtaBand } from "@/components/sections/CtaBand";
import { FAQSection } from "@/components/sections/FAQSection";
import { SolutionJourney } from "@/components/sections/SolutionJourney";
import { StickySolutionCta } from "@/components/sections/StickySolutionCta";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { servicesContent, servicesPage } from "@/content/services";
import type { ServiceSlug } from "@/content/serviceCatalog";
import { site } from "@/content/site";
import { serviceNavigation } from "@/content/serviceNavigation";
import { work } from "@/content/work";
import { createPageMetadata } from "@/lib/metadata";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const deliverableIcons: Record<ServiceSlug, readonly LucideIcon[]> = {
  "web-development": [MousePointerClick, Search, CalendarCheck, BarChart3],
  "business-automation": [ClipboardCheck, Plug, BarChart3, Bell],
  "mobile-app-development": [Smartphone, CalendarCheck, MousePointerClick, Plug],
  "web-application": [LayoutDashboard, MousePointerClick, Search, Plug],
};

function getSolution(slug: string) {
  const solution = servicesPage.solutions.find((item) => item.slug === slug);

  if (!solution) {
    throw new Error(`Missing service page content for "${slug}".`);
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
    notFound();
  }

  const solution = getSolution(service.slug);

  return createPageMetadata({
    title: solution.name,
    description: solution.metaDescription,
    path: `/services/${service.slug}`,
    canonical: true,
    siteName: site.brand,
  });
}

export default async function ServicePage(props: ServicePageProps) {
  const { slug } = await props.params;
  const service = servicesContent.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const solution = getSolution(service.slug);
  const relatedServices = servicesContent.services
    .filter((item) => item.slug !== service.slug)
    .map((related) => {
      const navigation = serviceNavigation.find(
        (item) => item.slug === related.slug,
      );

      if (!navigation) {
        throw new Error(
          `Missing service navigation details for "${related.slug}".`,
        );
      }

      return { ...related, tagline: navigation.tagline };
    });
  const proofProjects = solution.proofSlugs.flatMap((slug) => {
    const project = work.find((item) => item.slug === slug);
    return project ? [project] : [];
  });
  const faqItems = [
    ...solution.faqExtra.map(({ q, a }) => ({
      question: q,
      answer: a,
    })),
    ...servicesPage.faq.items
      .filter(({ id }) => id === "project-pricing" || id === "code-ownership")
      .map(({ q, a }) => ({
        question: q,
        answer: a,
      })),
  ];
  const [accentWord, ...titleWords] = solution.name.split(" ");
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: new URL("/", siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: new URL("/services", siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: solution.name,
        item: new URL(`/services/${service.slug}`, siteUrl).toString(),
      },
    ],
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <Section
        aria-label={solution.name}
        className="relative overflow-hidden !pt-[calc(var(--navbar-bottom,72px)+2.5rem)] md:!pt-[calc(var(--navbar-bottom,72px)+3rem)]"
        id="solution-hero"
        tone="alt"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
        >
          <HeroBackdrop />
        </div>
        <div className="relative z-10">
          <div>
            <Breadcrumbs
              current={solution.name}
              parent="Services"
              parentHref="/services"
            />
          </div>
          <h1 className="mt-5 max-w-[18ch] font-body text-[clamp(3rem,7vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            <span className="text-highlight">{accentWord}</span>
            {titleWords.length > 0 ? ` ${titleWords.join(" ")}` : null}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[18px] leading-relaxed text-muted md:text-[20px]">
            {solution.headline}
          </p>
          <div className="mt-6 flex flex-col gap-3 md:flex-row">
            <Button className="w-full !rounded-full md:w-auto" href="/contact">
              {site.callToAction}
            </Button>
            <Button
              className="w-full !rounded-full md:w-auto"
              href="/services"
              variant="ghost"
            >
              All services
            </Button>
          </div>
          <div className="mt-8 grid border-y border-line md:grid-cols-2">
            <div className="border-b border-line py-4 md:border-b-0 md:border-r md:pr-8">
              <p className="text-[14px] font-semibold text-muted">Best for</p>
              <p className="mt-1 text-[18px] leading-relaxed text-fg">
                {solution.bestFor}
              </p>
            </div>
            <div className="py-4 md:pl-8">
              <p className="text-[14px] font-semibold text-muted">
                Starts with
              </p>
              <p className="mt-1 text-[18px] leading-relaxed text-fg">
                {solution.firstStep}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section aria-label="The problem" className="!pb-6 md:!pb-8" tone="base">
        <p className="text-small font-semibold text-brand">The problem</p>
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

      <Section aria-label="How it works" tone="base">
        <div
          className="rounded-[clamp(1.5rem,3vw,2.5rem)] bg-band px-5 py-10 text-band-fg sm:px-8 sm:py-14 lg:px-10 lg:py-20"
          data-theme="dark"
        >
          <h2 className="font-body text-h2 font-bold tracking-[-0.02em] text-band-fg">
            {solution.journeyTitle}
          </h2>
          <div className="mt-8">
            <SolutionJourney
              solutionName={solution.name}
              steps={solution.journey}
            />
          </div>
        </div>
      </Section>

      <Section aria-label="What you get" tone="alt">
        <h2 className="font-body text-h2 font-bold tracking-[-0.02em]">
          What you get
        </h2>
        <ul className="mt-8">
          {solution.includesTitle.map((title, index) => {
            const Icon = deliverableIcons[service.slug][index];

            if (!Icon) {
              throw new Error(
                `Missing deliverable icon for "${service.slug}" at index ${index}.`,
              );
            }

            return (
              <li
                className="group border-t border-line py-8 transition-colors duration-150 last:border-b md:px-4 md:hover:bg-bg-alt"
                key={title}
              >
                <div className="flex flex-col gap-4 md:grid md:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] md:items-center md:gap-8">
                  <div className="flex items-center gap-4">
                    <IconBadge
                      className="!h-[52px] !w-[52px] !shrink-0 !rounded-lg border border-brand/25 bg-brand/[0.14] text-brand transition-colors duration-150 [[data-theme=dark]_&]:border-accent/30 [[data-theme=dark]_&]:bg-accent/[0.16] [[data-theme=dark]_&]:text-accent md:group-hover:border-brand md:group-hover:bg-brand md:group-hover:text-brand-fg md:[[data-theme=dark]_.group:hover_&]:border-accent md:[[data-theme=dark]_.group:hover_&]:bg-accent md:[[data-theme=dark]_.group:hover_&]:text-brand-fg"
                      icon={Icon}
                      iconSize={24}
                    />
                    <h3 className="font-body text-[26px] font-semibold leading-snug tracking-[-0.02em]">
                      {title}
                    </h3>
                  </div>
                  <p className="text-[17px] leading-relaxed text-muted md:text-[18px]">
                    {solution.includesDetail[index]}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section aria-label="How we start" tone="base">
        <Card className="border border-line bg-card p-6 hover:!translate-y-0 hover:!border-line [[data-theme=dark]_&]:bg-bg-raised md:p-10">
          <p className="text-small font-semibold text-muted">How we start</p>
          <h2 className="mt-3 font-body text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-fg">
            {solution.firstStep}
          </h2>
          <div className="mt-7 grid grid-cols-1 items-start gap-0 md:grid-cols-3">
            {(
              [
                ["We do", solution.firstStepDetail.we],
                ["You get", solution.firstStepDetail.get],
                ["We need from you", solution.firstStepDetail.need],
              ] as const
            ).map(([label, items]) => (
              <div
                className="border-t border-line py-5 md:border-l md:border-t-0 md:px-7 md:py-2 md:first:border-l-0 md:first:pl-0"
                key={label}
              >
                <h3 className="text-[15px] font-semibold text-muted">
                  {label}
                </h3>
                <ul className="mt-3 space-y-3 text-[17px] leading-relaxed text-fg">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center">
            <Button className="w-full !rounded-full md:w-auto" href="/contact">
              {site.callToAction}
            </Button>
            <Link
              className="inline-flex min-h-11 items-center font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-offset-4 md:px-4"
              href="/services#how-we-work"
            >
              See how we work
            </Link>
          </div>
        </Card>
      </Section>

      {proofProjects.length > 0 ? (
        <Section
          aria-label={servicesPage.proofLabel}
          className={proofProjects.length === 1 ? "!py-8 md:!py-10" : ""}
          tone="alt"
        >
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-body text-h2 font-bold tracking-[-0.02em]">
              {servicesPage.proofLabel}
            </h2>
            <Link
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-offset-4"
              href="/portfolio"
            >
              View all projects
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {proofProjects.map((project, index) => (
              <div
                className={
                  proofProjects.length === 1 ||
                  (proofProjects.length === 3 && index === 0)
                    ? "md:col-span-2"
                    : ""
                }
                key={project.slug}
              >
                <ProjectCard
                  index={index}
                  project={
                    service.slug === "web-application" &&
                    project.slug === "leadflow"
                      ? { ...project, summary: servicesPage.leadFlowSummary }
                      : project
                  }
                  reveal={false}
                  summaryClamp={false}
                  variant={project.images?.cover ? "feature" : "compact"}
                />
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <Section
        aria-label="Related services"
        title="Related services"
        tone="base"
      >
        <div className="overflow-hidden rounded-lg border border-line bg-bg-raised">
          {relatedServices.map((related, index) => (
            <Link
              className={`group flex items-center justify-between gap-5 p-5 transition-colors hover:bg-bg-alt focus-visible:outline-offset-4 sm:p-6 ${
                index > 0 ? "border-t border-line" : ""
              }`}
              href={`/services/${related.slug}`}
              key={related.slug}
            >
              <div className="min-w-0">
                <h3 className="font-body text-h3 font-bold tracking-[-0.02em] transition-colors group-hover:text-brand">
                  {related.name}
                </h3>
                <p className="mt-2 text-body leading-relaxed text-muted">
                  {related.tagline}
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="shrink-0 text-brand transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                size={22}
              />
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
          buttonLabel={site.callToAction}
          secondaryButtonLabel={servicesPage.closing.secondary}
          secondaryHref="/portfolio"
          stackActionsOnMobile
          text={solution.closing.text}
          title={solution.closing.title}
        />
      </div>
      <StickySolutionCta />
    </>
  );
}
