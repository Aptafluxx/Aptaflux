"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import type { KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Button } from "@/components/ui/Button";
import { serviceIcons } from "@/components/ui/serviceIcons";
import { servicesPage } from "@/content/services";
import { serviceCatalog } from "@/content/serviceCatalog";
import type { ServiceSlug } from "@/content/serviceCatalog";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { work } from "@/content/work";

const hashListeners = new Set<() => void>();
const legacyHubHashes: Record<string, ServiceSlug> = {
  "conversion-engine": "web-development",
  "digital-operations": "web-application",
};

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

function getCurrentHash() {
  return window.location.hash.slice(1);
}

function getActiveIndexFromHash(hash: string) {
  const slug = legacyHubHashes[hash] ?? hash;
  const hashIndex = solutions.findIndex((solution) => solution.slug === slug);
  return hashIndex >= 0 ? hashIndex : 0;
}

function getServerHash() {
  return "";
}

function notifyHashListeners() {
  hashListeners.forEach((listener) => listener());
}

const solutions = servicesPage.solutions.map((solution) => {
  return {
    ...solution,
    hubHash: serviceCatalog[solution.slug].hubHash,
    proofProjects: solution.proofSlugs.flatMap((slug) => {
      const project = work.find((item) => item.slug === slug);
      return project
        ? [
            {
              title: project.name,
              slug: project.slug,
              image: project.images?.cover,
              portrait: project.kind === "mobile",
            },
          ]
        : [];
    }),
  };
});

export function ServicesExplorer() {
  const shouldReduceMotion = useReducedMotion();
  const activeHash = useSyncExternalStore(
    subscribeToHash,
    getCurrentHash,
    getServerHash,
  );
  const activeIndex = getActiveIndexFromHash(activeHash);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabStripRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ensureActiveTabIsVisible = () => {
      const strip = tabStripRef.current;
      const tab = tabRefs.current[activeIndex];

      if (!strip || !tab) {
        return;
      }

      const stripRect = strip.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();

      if (tabRect.left < stripRect.left) {
        strip.scrollLeft += tabRect.left - stripRect.left;
      } else if (tabRect.right > stripRect.right) {
        strip.scrollLeft += tabRect.right - stripRect.right;
      }
    };

    ensureActiveTabIsVisible();
    const frame = requestAnimationFrame(ensureActiveTabIsVisible);
    window.addEventListener("resize", ensureActiveTabIsVisible);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", ensureActiveTabIsVisible);
    };
  }, [activeIndex, activeHash]);

  const activateTab = (index: number) => {
    const hash = `#${solutions[index].hubHash}`;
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
      <motion.div
        className="-mx-5 mb-6 min-w-0 overflow-x-auto snap-x snap-mandatory px-5 sm:mx-0 sm:flex sm:justify-start sm:px-0 lg:overflow-visible"
        layoutScroll
        ref={tabStripRef}
      >
        <div
          aria-label={servicesPage.solutionsIntro.title}
          aria-orientation="horizontal"
          className="glass flex w-max min-w-full gap-1 rounded-full border border-line bg-bg-raised p-1 sm:w-fit sm:min-w-0"
          role="tablist"
        >
          {solutions.map((solution, index) => (
            <motion.button
              aria-controls={`services-panel-${solution.hubHash}`}
              aria-selected={activeIndex === index}
              className={`relative shrink-0 snap-center whitespace-nowrap rounded-full px-4 py-2.5 text-small font-semibold transition-colors motion-reduce:transition-none md:px-3 ${
                activeIndex === index
                  ? "text-brand-fg"
                  : "text-fg hover:bg-bg"
              }`}
              id={`services-tab-${solution.hubHash}`}
              key={solution.number}
              onClick={() => activateTab(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              role="tab"
              tabIndex={activeIndex === index ? 0 : -1}
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              {activeIndex === index ? (
                <motion.span
                  className="absolute inset-0 rounded-full bg-brand"
                  layoutId="services-tab-pill"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 500,
                          damping: 40,
                          mass: 0.6,
                        }
                  }
                />
              ) : null}
              <span className="relative z-10">
                {solution.number} {solution.name}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1">
        {solutions.map((solution, index) => {
          const isActive = activeIndex === index;
          const ServiceIcon = serviceIcons[solution.slug];

          return (
            <div
              aria-hidden={!isActive}
              aria-labelledby={`services-tab-${solution.hubHash}`}
              className={`min-w-0 ${
                isActive
                  ? "block visible md:col-start-1 md:row-start-1"
                  : "hidden md:col-start-1 md:row-start-1 md:block md:invisible"
              }`}
              id={`services-panel-${solution.hubHash}`}
              inert={!isActive}
              key={solution.number}
              role="tabpanel"
              tabIndex={0}
            >
              <div className="flex h-full min-w-0 flex-col rounded-2xl border border-line bg-bg-raised p-5 sm:p-8">
                <motion.div
                  animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  className="grid min-w-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center lg:content-center lg:gap-x-10 lg:gap-y-0"
                  initial={false}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.25,
                    ease: "easeOut",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-xl bg-brand text-brand-fg lg:col-start-1 lg:row-start-1"
                  >
                    <ServiceIcon aria-hidden="true" size={22} />
                  </span>

                  <div className="lg:col-start-1 lg:row-start-2">
                    <h2 className="mt-5 max-w-[24ch] font-body text-[clamp(1.75rem,2.6vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                      {solution.headline}
                    </h2>
                    <p className="mt-3 max-w-[65ch] text-body font-medium leading-relaxed text-fg">
                      {solution.problem}
                    </p>
                  </div>

                  <div className="rounded-xl bg-bg-alt p-5 sm:p-6 lg:col-start-2 lg:row-span-3 lg:row-start-1">
                    <p className="text-small font-semibold">Includes</p>
                    <ul className="mt-3 grid min-w-0 grid-cols-1 gap-3">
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

                    {solution.proofProjects.length > 0 ? (
                      <div className="mt-6 min-w-0 border-t border-line pt-5">
                        <p className="text-small font-semibold">
                          {servicesPage.proofLabel}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {solution.proofProjects.map((project) => (
                            <li key={project.slug}>
                              <LinkPreview
                                image={project.image}
                                portrait={project.portrait}
                              >
                                <Button
                                  className="!min-h-9 !rounded-full !px-3 !py-1.5"
                                  href={`/portfolio/${project.slug}`}
                                  variant="ghost"
                                >
                                  {project.title}
                                </Button>
                              </LinkPreview>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>

                  <ArrowButton
                    className="w-full whitespace-nowrap lg:col-start-1 lg:row-start-3 lg:mt-6 lg:w-fit"
                    href={`/services/${solution.slug}`}
                  >
                    <span className="md:hidden">Explore service</span>
                    <span className="hidden md:inline">
                      Explore {solution.name}
                    </span>
                  </ArrowButton>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
