"use client";

import { useRef, useSyncExternalStore } from "react";
import type { ComponentType, KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { ServiceAutomation } from "@/components/art/ServiceAutomation";
import { ServiceConversion } from "@/components/art/ServiceConversion";
import { ServicePlatform } from "@/components/art/ServicePlatform";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Button } from "@/components/ui/Button";
import { servicesContent, servicesPage } from "@/content/services";
import { work } from "@/content/work";

const serviceArt: Record<string, ComponentType<{ className?: string }>> = {
  "Conversion Engine": ServiceConversion,
  "Business Automation System": ServiceAutomation,
  "Digital Operations Platform": ServicePlatform,
};

const solutionHashes = [
  "conversion-engine",
  "business-automation",
  "digital-operations",
] as const;

const hashListeners = new Set<() => void>();

function subscribeToHash(listener: () => void) {
  hashListeners.add(listener);
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);

  return () => {
    hashListeners.delete(listener);
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

function getActiveIndexFromHash() {
  const hashIndex = solutionHashes.findIndex(
    (hash) => hash === window.location.hash.slice(1),
  );
  return hashIndex >= 0 ? hashIndex : 0;
}

function getServerActiveIndex() {
  return 0;
}

function notifyHashListeners() {
  hashListeners.forEach((listener) => listener());
}

const solutions = servicesPage.solutions.map((solution) => {
  const service = servicesContent.services.find(
    (item) => item.name === solution.name,
  );

  if (!service) {
    throw new Error(`Missing service page route for "${solution.name}".`);
  }

  return {
    ...solution,
    slug: service.slug,
    proofProjects: solution.proofTitles.flatMap((title) => {
      const project = work.find((item) => item.name === title);
      return project ? [{ title, slug: project.slug }] : [];
    }),
  };
});

export function ServicesExplorer() {
  const shouldReduceMotion = useReducedMotion();
  const activeIndex = useSyncExternalStore(
    subscribeToHash,
    getActiveIndexFromHash,
    getServerActiveIndex,
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activateTab = (index: number) => {
    const hash = `#${solutionHashes[index]}`;
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}${hash}`,
    );
    notifyHashListeners();
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % solutions.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + solutions.length) % solutions.length;
    } else {
      return;
    }

    event.preventDefault();
    tabRefs.current[nextIndex]?.focus();
    activateTab(nextIndex);
  };

  return (
    <>
      <div className="-mx-5 mb-6 overflow-x-auto snap-x snap-mandatory px-5 sm:mx-0 sm:flex sm:justify-start sm:overflow-visible sm:px-0">
        <div
          aria-label={servicesPage.solutionsIntro.title}
          aria-orientation="horizontal"
          className="glass flex w-max min-w-full gap-1 rounded-full border border-line bg-bg-raised p-1 sm:w-fit sm:min-w-0"
          role="tablist"
        >
          {servicesPage.solutions.map((solution, index) => (
            <button
              aria-controls={`services-panel-${solutionHashes[index]}`}
              aria-selected={activeIndex === index}
              className={`shrink-0 snap-center whitespace-nowrap rounded-full px-4 py-2.5 text-small font-semibold transition-colors motion-reduce:transition-none ${
                activeIndex === index
                  ? "bg-brand text-brand-fg"
                  : "text-fg hover:bg-bg"
              }`}
              id={`services-tab-${solutionHashes[index]}`}
              key={solution.number}
              onClick={() => activateTab(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              role="tab"
              tabIndex={activeIndex === index ? 0 : -1}
              type="button"
            >
              {solution.number} {solution.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1">
        {solutions.map((solution, index) => {
          const isActive = activeIndex === index;
          const Illustration = serviceArt[solution.name];

          return (
            <div
              aria-hidden={!isActive}
              aria-labelledby={`services-tab-${solutionHashes[index]}`}
              className={`min-w-0 gap-6 rounded-lg border border-line bg-bg-raised p-5 transition-[opacity,visibility] duration-200 motion-reduce:transition-none sm:gap-8 sm:p-8 lg:grid-cols-[1.16fr_0.84fr] lg:gap-10 lg:p-10 ${
                isActive
                  ? "grid visible opacity-100 md:col-start-1 md:row-start-1"
                  : "hidden md:col-start-1 md:row-start-1 md:grid md:invisible md:opacity-0"
              }`}
              id={`services-panel-${solutionHashes[index]}`}
              inert={!isActive}
              key={solution.number}
              role="tabpanel"
              tabIndex={0}
            >
              <div className="order-2 min-w-0 lg:order-1">
                <p className="text-small font-semibold text-brand">
                  {solution.number} / {solution.name}
                </p>
                <h2 className="mt-3 font-body text-[clamp(1.75rem,2.6vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                  {solution.headline}
                </h2>
                <p className="mt-4 text-body font-medium leading-relaxed text-fg">
                  {solution.problem}
                </p>

                <div className="mt-6">
                  <p className="text-small font-semibold">Includes</p>
                  <ul className="mt-3 grid min-w-0 grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2">
                    {solution.includes.map((item) => (
                      <li
                        className="flex min-w-0 items-start gap-2 text-body leading-relaxed text-fg"
                        key={item}
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-brand"
                          size={16}
                        />
                        <span className="min-w-0">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-small font-semibold">Best for</p>
                    <p className="mt-1 text-body leading-relaxed text-fg">
                      {solution.bestFor}
                    </p>
                  </div>
                  <div>
                    <p className="text-small font-semibold">Good first step</p>
                    <p className="mt-1 text-body leading-relaxed text-fg">
                      {solution.firstStep}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <ArrowButton
                    className="whitespace-nowrap"
                    href={`/services/${solution.slug}`}
                  >
                    <span className="md:hidden">Explore solution</span>
                    <span className="hidden md:inline">
                      Explore {solution.name}
                    </span>
                  </ArrowButton>
                </div>
              </div>

              <div className="order-1 min-w-0 lg:order-2">
                <div className="services-stage relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-bg-alt lg:h-full">
                  <div aria-hidden="true" className="services-stage-grid" />
                  <div aria-hidden="true" className="services-stage-glow" />
                  <div className="relative z-10 flex aspect-[4/3] w-full flex-none items-center justify-center lg:aspect-auto lg:min-h-0 lg:flex-1">
                    {isActive ? (
                      <motion.div
                        animate={{ opacity: 1, y: 0 }}
                        className="flex w-[90%] max-w-[480px] items-center justify-center"
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 8 }
                        }
                        key={solution.number}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.25,
                          ease: "easeOut",
                        }}
                      >
                        <Illustration className="!h-auto w-full" />
                      </motion.div>
                    ) : null}
                  </div>
                  {solution.proofProjects.length > 0 ? (
                    <div className="relative z-10 border-t border-line p-4 lg:mt-auto">
                    <p className="text-small font-semibold">
                      {servicesPage.proofLabel}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {solution.proofProjects.map((project) => (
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
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
