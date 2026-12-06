"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function StickySolutionCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("solution-hero");
    const closing = document.getElementById("solution-closing");

    if (!hero || !closing) {
      return;
    }

    const visibleSections = new Map<string, boolean>();
    let closingHasEnteredViewport = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleSections.set(entry.target.id, entry.isIntersecting);
          if (
            entry.target.id === "solution-closing" &&
            entry.isIntersecting &&
            entry.intersectionRatio > 0
          ) {
            closingHasEnteredViewport = true;
          }
        });

        const heroIsVisible = visibleSections.get("solution-hero") ?? true;
        setIsVisible(!heroIsVisible && !closingHasEnteredViewport);
      },
      { threshold: 0 },
    );

    observer.observe(hero);
    observer.observe(closing);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!isVisible}
      className={`solution-sticky-cta fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 px-3 pt-3 pb-[calc(env(safe-area-inset-bottom)_+_0.75rem)] backdrop-blur transition-none md:hidden ${
        isVisible
          ? "opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      inert={!isVisible}
    >
      <Button
        className="w-full !rounded-full"
        href="/contact"
      >
        {site.callToAction}
      </Button>
    </div>
  );
}
