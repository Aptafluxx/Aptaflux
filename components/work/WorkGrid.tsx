"use client";

import { useMemo, useState } from "react";
import { ProjectCard, SpotlightProjectCard } from "@/components/work/ProjectCard";
import { work } from "@/content/work";

const filters = ["All", "Websites", "Mobile apps", "Automation"] as const;
type ProjectFilter = (typeof filters)[number];

function matchesFilter(filter: Exclude<ProjectFilter, "All">, project: (typeof work)[number]) {
  if (filter === "Websites") return project.kind === "website";
  if (filter === "Mobile apps") return project.kind === "mobile";
  return project.category === filter;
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
        {filters.map((filter) => (
          <button
            aria-pressed={activeFilter === filter}
            className={`min-h-11 rounded-full border px-4 py-2 text-small transition-[color,background-color,border-color,transform] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 ${
              activeFilter === filter
                ? "border-brand bg-brand text-brand-fg"
                : "border-fg/30 text-fg/85 hover:border-brand hover:text-fg"
            }`}
            key={filter}
            onClick={() => setActiveFilter(filter)}
            type="button"
          >
            {filter}{" "}
            {filter === "All"
              ? work.length
              : work.filter((project) => matchesFilter(filter, project)).length}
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
