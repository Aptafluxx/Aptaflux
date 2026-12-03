"use client";

import {
  BarChart3,
  Database,
  FileText,
  LayoutDashboard,
  Mail,
  MousePointerClick,
  Plug,
  Search,
  Smartphone,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { IconBadge } from "@/components/ui/IconBadge";

type JourneyStep = {
  label: string;
  text: string;
};

type SolutionJourneyProps = {
  solutionName: string;
  steps: readonly JourneyStep[];
};

const journeyIcons: Record<string, readonly LucideIcon[]> = {
  "Conversion Engine": [Search, FileText, MousePointerClick, Mail],
  "Business Automation System": [Zap, Plug, Workflow, BarChart3],
  "Digital Operations Platform": [
    Users,
    Smartphone,
    Database,
    LayoutDashboard,
  ],
};

export function SolutionJourney({
  solutionName,
  steps,
}: SolutionJourneyProps) {
  const shouldReduceMotion = useReducedMotion();
  const icons = journeyIcons[solutionName];

  if (!icons || icons.length !== steps.length) {
    throw new Error(`Missing journey icons for "${solutionName}".`);
  }

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute bottom-[22px] left-[21px] top-[22px] w-px bg-line md:hidden"
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[22px] left-[21px] top-[22px] w-px origin-top bg-brand md:hidden"
        initial={shouldReduceMotion ? false : { scaleY: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          ease: "easeOut",
        }}
        viewport={{ once: true, amount: 0.3 }}
        whileInView={{ scaleY: 1 }}
      />
      <div
        aria-hidden="true"
        className="absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-px bg-line md:block"
      />
      <motion.div
        aria-hidden="true"
        className="absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-px origin-left bg-brand md:block"
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          ease: "easeOut",
        }}
        viewport={{ once: true, amount: 0.3 }}
        whileInView={{ scaleX: 1 }}
      />
      <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
        {steps.map((step, index) => {
          const Icon = icons[index];

          if (!Icon) {
            throw new Error(
              `Missing journey icon for "${solutionName}" at index ${index}.`,
            );
          }

          return (
            <li
              className="relative z-10 flex min-w-0 items-start gap-4 md:flex-col md:items-center md:gap-4"
              key={step.label}
            >
              <div className="relative shrink-0">
                <IconBadge
                  className="!rounded-full bg-bg-raised"
                  icon={Icon}
                />
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-bg bg-brand px-1 text-[10px] font-bold text-brand-fg">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="min-w-0 md:text-center">
                <h3 className="font-body text-h3 font-bold tracking-[-0.02em]">
                  {step.label}
                </h3>
                <p className="mt-2 text-body leading-relaxed text-muted">
                  {step.text}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
