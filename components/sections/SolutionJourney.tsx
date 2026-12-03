"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";

type JourneyStep = {
  label: string;
  text: string;
};

type SolutionJourneyProps = {
  solutionName: string;
  steps: readonly JourneyStep[];
};

function JourneyFragment({ solutionName }: { solutionName: string }) {
  const fragmentClass =
    "mx-auto flex h-[140px] w-full max-w-[280px] items-center justify-center rounded-lg border border-line bg-card p-3 md:w-[240px]";

  if (solutionName === "Conversion Engine") {
    return (
      <div aria-hidden="true" className={fragmentClass}>
        <div className="w-full max-w-40 rounded-md border border-line bg-bg-raised p-4">
          <span className="block h-3 rounded-sm border border-line bg-card" />
          <span className="mt-3 block h-3 rounded-sm border border-line bg-card" />
          <span className="mt-4 block h-4 w-16 rounded-sm bg-accent" />
        </div>
      </div>
    );
  }

  if (solutionName === "Business Automation System") {
    return (
      <div aria-hidden="true" className={fragmentClass}>
        <div className="relative flex w-full max-w-40 items-center justify-between">
          <span className="absolute left-5 right-5 top-1/2 h-0.5 bg-line" />
          <span className="relative size-10 rounded-full border border-line bg-bg-raised" />
          <span className="relative size-10 rounded-full border border-line bg-bg-raised" />
          <span className="relative flex size-10 items-center justify-center rounded-full border border-line bg-bg-raised">
            <span className="absolute left-3 top-2 h-3 w-1.5 rotate-[-45deg] border-b-2 border-l-2 border-accent" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={fragmentClass}>
      <div className="h-[112px] w-[64px] rounded-xl border-2 border-line bg-bg-raised p-2">
        <span className="mx-auto block h-1 w-4 rounded-full bg-line" />
        <div className="mt-4 space-y-3">
          <span className="block h-2 rounded-full bg-line" />
          <span className="block h-2 rounded-full bg-line" />
          <span className="block h-2 rounded-full bg-line" />
        </div>
      </div>
    </div>
  );
}

export function SolutionJourney({
  solutionName,
  steps,
}: SolutionJourneyProps) {
  const shouldReduceMotion = useReducedMotion();
  const revealVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.45,
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };
  const stepListVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };
  const lineXVariants: Variants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: shouldReduceMotion ? 0 : 0.8, ease: "easeOut" },
    },
  };
  const lineYVariants: Variants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: { duration: shouldReduceMotion ? 0 : 0.8, ease: "easeOut" },
    },
  };
  const stepVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.3, ease: "easeOut" },
    },
  };

  if (steps.length !== 4) {
    throw new Error(`Expected four journey steps for "${solutionName}".`);
  }

  return (
    <motion.div
      animate={shouldReduceMotion ? "visible" : undefined}
      className="relative"
      initial={shouldReduceMotion ? false : "hidden"}
      variants={revealVariants}
      viewport={{ once: true, amount: 0.3 }}
      whileInView={shouldReduceMotion ? undefined : "visible"}
    >
      <div
        aria-hidden="true"
        className="absolute bottom-5 left-[21px] top-5 w-0.5 bg-band-fg/30 md:hidden"
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-5 left-[21px] top-5 w-0.5 origin-top bg-accent md:hidden"
        variants={lineYVariants}
      />
      <div
        aria-hidden="true"
        className="absolute left-[12.5%] right-[12.5%] top-[21px] hidden h-0.5 bg-band-fg/30 md:block"
      />
      <motion.div
        aria-hidden="true"
        className="absolute left-[12.5%] right-[12.5%] top-[21px] hidden h-0.5 origin-left bg-accent md:block"
        variants={lineXVariants}
      />
      <motion.ol
        className="relative grid gap-8 md:grid-cols-4 md:gap-6"
        variants={stepListVariants}
      >
        {steps.map((step, index) => (
          <motion.li
            className="relative z-10 flex min-w-0 items-start gap-4 md:flex-col md:items-center md:gap-4"
            key={step.label}
            variants={stepVariants}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-band-fg/35 bg-band-fg/10 font-body text-small font-bold text-band-fg">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 md:text-center">
              <h3 className="font-body text-[22px] font-bold tracking-[-0.02em] text-band-fg">
                {step.label}
              </h3>
              <p className="mt-2 text-[17px] leading-relaxed text-band-fg">
                {step.text}
              </p>
              {index === 2 ? (
                <div className="mt-4 md:flex md:justify-center">
                  <JourneyFragment solutionName={solutionName} />
                </div>
              ) : null}
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </motion.div>
  );
}
