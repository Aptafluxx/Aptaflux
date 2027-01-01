import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { artComponents } from "@/components/art";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { DeviceFrame } from "@/components/work/DeviceFrame";
import { AccentRule } from "@/components/work/AccentRule";
import { CategoryLabel, TechnologyChip } from "@/components/work/ProjectMeta";
import { homeContent } from "@/content/home";
import { workPageContent, type WorkProject } from "@/content/work";

type HoverEffect = "overlay" | "reveal";

type ProjectCardProps = {
  hover?: HoverEffect;
  reveal?: boolean;
  index?: number;
  from?: "left" | "right";
  project: WorkProject;
  summaryClamp?: boolean;
  variant?: "default" | "compact" | "feature";
  layout?: "horizontal";
};

function ProjectCover({
  project,
  priority = false,
  hover = "overlay",
}: {
  hover?: HoverEffect;
  project: WorkProject;
  priority?: boolean;
}) {
  const cover = project.images?.cover;
  const secondImage =
    hover === "reveal" && cover
      ? project.images?.gallery?.find((src) => src !== cover)
      : undefined;
  const reveal = secondImage ? (
    <Image
      alt=""
      className="card-reveal object-cover object-top"
      fill
      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
      src={secondImage}
    />
  ) : null;

  return (
    <div className="relative aspect-[16/10] overflow-visible rounded-lg bg-[rgb(var(--bg))] [container-type:size]">
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-0 opacity-80"
      />
      <div className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.03]">
        {project.images?.cover ? (
          <DeviceFrame
            device={project.kind === "mobile" ? "phone" : "laptop"}
            mobileAlt={
              project.images.alt?.mobile ?? `${project.name} on mobile`
            }
            mobileImage={
              project.kind === "website" ? project.images.mobile : undefined
            }
          >
            <Image
              alt={project.images.alt?.cover ?? `${project.name} cover`}
              className="h-full w-full object-cover object-top"
              fill
              priority={priority}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              src={project.images.cover}
            />
            {reveal}
          </DeviceFrame>
        ) : project.cover === "ProjectCover" ? (
          <artComponents.ProjectCover project={project} />
        ) : (
          <DeviceFrame device="laptop">
            <artComponents.EmberFig />
          </DeviceFrame>
        )}
      </div>
      {hover === "overlay" ? (
        <div aria-hidden="true" className="card-overlay">
          <span className="card-overlay-pill">
            {workPageContent.projectLabels.readCaseStudy}
          </span>
        </div>
      ) : null}
    </div>
  );
}

export function ProjectCard({
  hover = "overlay",
  index = 0,
  from,
  project,
  reveal = true,
  summaryClamp = true,
  variant = "default",
  layout,
}: ProjectCardProps) {
  const horizontalFeature = layout === "horizontal" && variant === "feature";
  const featureTitleClassName = horizontalFeature
    ? "mt-5 font-body text-h2 font-bold tracking-[-0.02em] transition-colors group-hover:text-brand lg:mt-0"
    : "mt-5 font-body text-h2 font-bold tracking-[-0.02em] transition-colors group-hover:text-brand";
  const featureContent = (
    <>
      <h2 className={featureTitleClassName}>{project.name}</h2>
      <p
        className={`mt-2 text-body leading-relaxed text-muted ${
          summaryClamp ? "line-clamp-1" : ""
        }`}
      >
        {project.summary}
      </p>
      <span className="mt-auto flex items-center gap-2 pt-5 text-small font-semibold text-brand">
        Explore project
        <ArrowUpRight aria-hidden="true" size={16} />
      </span>
    </>
  );
  const card = (
    <Link
      aria-label={`${
        variant === "feature" ? "Explore project" : homeContent.work.projectLink
      }: ${project.name}`}
      className="group block h-full rounded-lg focus-visible:outline-offset-4"
      href={`/portfolio/${project.slug}`}
      prefetch={false}
    >
      <Card
        className={
          horizontalFeature
            ? "grid h-full grid-cols-1 gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-8 lg:p-8"
            : "flex h-full flex-col p-5 sm:p-6"
        }
      >
        {variant !== "compact" ? (
          <ProjectCover
            hover={hover}
            priority={index === 0}
            project={project}
          />
        ) : null}
        {variant === "feature" ? (
          horizontalFeature ? (
            <div className="flex flex-col">{featureContent}</div>
          ) : (
            featureContent
          )
        ) : (
          <>
            <div
              className={`flex items-center justify-between gap-3 ${
                variant === "default" ? "mt-4" : ""
              }`}
            >
              <CategoryLabel category={project.category} kind={project.kind} />
              {project.year ? (
                <p className="shrink-0 text-small text-muted">{project.year}</p>
              ) : null}
            </div>
            <h2 className="mt-2 font-body text-work-title font-bold tracking-[-0.02em] transition-colors group-hover:text-brand">
              {project.name}
            </h2>
            <p
              className={`mt-2 text-body leading-relaxed text-muted ${
                summaryClamp ? "line-clamp-3" : ""
              }`}
            >
              {project.summary}
            </p>
            <div className="mt-auto pt-5">
              <AccentRule />
            </div>
            <span className="mt-5 text-small font-semibold text-brand">
              {homeContent.work.projectLink}
            </span>
          </>
        )}
      </Card>
    </Link>
  );

  return reveal ? (
    <Reveal className="h-full" delay={from ? 0 : index * 0.06} from={from}>
      {card}
    </Reveal>
  ) : (
    card
  );
}

export function SpotlightProjectCard({ project }: { project: WorkProject }) {
  return (
    <Reveal from="left">
      <Link
        className="group grid overflow-hidden rounded-lg border border-line bg-card md:grid-cols-[1.1fr_0.9fr]"
        href={`/portfolio/${project.slug}`}
        prefetch={false}
      >
        <div className="min-h-[260px] p-4 sm:p-6">
          <ProjectCover hover="reveal" project={project} />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap gap-2 text-small text-muted">
            <span className="rounded-full bg-brand px-3 py-1 text-brand-fg">
              {workPageContent.projectLabels.featuredProject}
            </span>
            <CategoryLabel category={project.category} kind={project.kind} />
          </div>
          <h2 className="mt-5 font-body text-h2 font-bold tracking-[-0.03em] transition-colors group-hover:text-brand">
            {project.name}
          </h2>
          <p className="mt-3 text-body leading-relaxed text-muted">
            {project.summary}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <li key={tag}>
                <TechnologyChip technology={tag} />
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <AccentRule />
          </div>
          <span className="mt-6 text-small font-semibold text-brand">
            {workPageContent.projectLabels.readCaseStudy}
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
