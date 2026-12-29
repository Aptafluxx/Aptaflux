"use client";

import { useMemo, useState } from "react";
import { ProjectCard, SpotlightProjectCard } from "@/components/work/ProjectCard";
import { serviceCatalogItems } from "@/content/serviceCatalog";
import type { ServiceSlug } from "@/content/serviceCatalog";
import { work } from "@/content/work";

const filters = [{ slug: "All" as const, name: "All" }, ...serviceCatalogItems];
type ProjectFilter = "All" | ServiceSlug;

function matchesFilter(filter: ServiceSlug, project: (typeof work)[number]) {
  return (
    project.solutionSlug === filter ||
    (filter === "web-application" && project.slug === "leadflow")
  );
}

export function WorkGrid() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const filteredProjects = useMemo(
    () =>
      activeFilter === "All"
        ? work
        : work.filter((project) => matchesFilter(activeFilter, project)),
    [activeFilter],
  );
  const spotlightProjects = filteredProjects.filter((project) => project.spotlight);
  const gridProjects = filteredProjects.filter((project) => !project.spotlight);

  return (
    <div className="overflow-x-clip">
      <div aria-label="Filter portfolio projects" className="flex flex-wrap gap-2" role="group">
        {filters.map(({ slug, name }) => (
          <button
            aria-pressed={activeFilter === slug}
            className={`min-h-11 max-w-full min-w-0 whitespace-normal rounded-full border px-4 py-2 text-left text-small transition-[color,background-color,border-color,transform] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 ${
              activeFilter === slug
                ? "border-brand bg-brand text-brand-fg"
                : "border-fg/30 text-fg/85 hover:border-brand hover:text-fg"
            }`}
            key={slug}
            onClick={() => setActiveFilter(slug)}
            type="button"
          >
            {name}{" "}
            {slug === "All"
              ? work.length
              : work.filter((project) => matchesFilter(slug, project)).length}
          </button>
        ))}
      </div>
      <p aria-atomic="true" aria-live="polite" className="mt-4 text-small text-muted">
        {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
      </p>
      {spotlightProjects.length > 0 ? (
        <div className="mt-8 space-y-5">
          {spotlightProjects.map((project) => (
            <SpotlightProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : null}
      <div
        className={`mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2 ${
          gridProjects.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"
        }`}
      >
        {gridProjects.map((project, index) => (
          <ProjectCard
            from={index % 2 === 0 ? "right" : "left"}
            hover="reveal"
            index={index}
            key={project.slug} project={project}
          />
        ))}
      </div>
    </div>
  );
}
