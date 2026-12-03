"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function StickySolutionCta() {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const closingReached = useRef(false);

  useEffect(() => {
    const hero = document.getElementById("solution-hero");
    const closing = document.getElementById("solution-closing");

    if (!hero || !closing) {
      return;
    }

    const visibleSections = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleSections.set(entry.target.id, entry.isIntersecting);
          if (entry.target.id === "solution-closing" && entry.isIntersecting) {
            closingReached.current = true;
          }
        });

        const heroIsVisible = visibleSections.get("solution-hero") ?? true;
        setIsVisible(!heroIsVisible && !closingReached.current);
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );

    observer.observe(hero);
    observer.observe(closing);

    return () => observer.disconnect();
  }, []);

  const transitionClass = shouldReduceMotion
    ? "transition-none"
    : "transition-[opacity,transform] duration-300";

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 p-3 backdrop-blur ${transitionClass} md:inset-x-auto md:bottom-6 md:left-1/2 md:border-0 md:bg-transparent md:p-0 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
      inert={!isVisible}
    >
      <Button
        className="w-full !rounded-full shadow-lg md:w-auto"
        href="/contact"
      >
        Book a discovery call
      </Button>
    </div>
  );
}
