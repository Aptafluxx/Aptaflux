"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type JourneyStep = {
  label: string;
  text: string;
};

type SolutionJourneyProps = {
  solutionName: string;
  steps: readonly JourneyStep[];
};

export function SolutionJourney({
  solutionName,
  steps,
}: SolutionJourneyProps) {
  const shouldReduceMotion = useReducedMotion();
  const journeyRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(journeyRef, { once: true, amount: 0.3 });
  const shouldDrawLine = isInView && !shouldReduceMotion;

  if (steps.length !== 4) {
    throw new Error(`Expected four journey steps for "${solutionName}".`);
  }

  return (
    <div className="relative" ref={journeyRef}>
      <div
        aria-hidden="true"
        className="absolute left-[12.5%] right-[12.5%] top-[21px] z-0 hidden h-0.5 bg-band-fg/30 md:block"
      />
      <motion.div
        aria-hidden="true"
        animate={shouldDrawLine ? { scaleX: [0, 1] } : { scaleX: 1 }}
        className="absolute left-[12.5%] right-[12.5%] top-[21px] z-0 hidden h-0.5 origin-left bg-accent md:block"
        initial={false}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          ease: "easeOut",
        }}
      />
      <ol className="relative grid gap-8 md:grid-cols-4 md:gap-0">
        {steps.map((step, index) => (
          <li
            className="relative z-10 flex min-w-0 items-start gap-4 md:flex-col md:items-center md:gap-4"
            key={step.label}
          >
            {index < steps.length - 1 ? (
              <>
                <span
                  aria-hidden="true"
                  className="absolute bottom-[-54px] left-[21px] top-[21px] z-0 w-0.5 bg-band-fg/30 md:hidden"
                />
                <motion.span
                  animate={
                    shouldDrawLine ? { scaleY: [0, 1] } : { scaleY: 1 }
                  }
                  aria-hidden="true"
                  className="absolute bottom-[-54px] left-[21px] top-[21px] z-0 w-0.5 origin-top bg-accent md:hidden"
                  initial={false}
                  transition={{
                    delay: shouldReduceMotion ? 0 : index * 0.12,
                    duration: shouldReduceMotion ? 0 : 0.8,
                    ease: "easeOut",
                  }}
                />
              </>
            ) : null}
            <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-band-fg/35 bg-band-fg/10 font-body text-small font-bold text-band-fg">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 md:text-center">
              <h3 className="font-body text-[22px] font-bold tracking-[-0.02em] text-band-fg">
                {step.label}
              </h3>
              <p className="mt-2 text-[17px] leading-relaxed text-band-fg">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
