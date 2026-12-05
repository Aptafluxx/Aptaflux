"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { Rule } from "@/components/ui/Rule";
import { easing, durations, reveal } from "@/lib/motion";

type PageHeaderProps = {
  accent?: string;
  accentUpright?: boolean;
  animateContent?: boolean;
  breadcrumb?: ReactNode;
  eyebrow?: ReactNode;
  intro?: ReactNode;
  showRule?: boolean;
  titleClassName?: string;
  title: string;
  visual?: ReactNode;
};

export function PageHeader({
  accent,
  accentUpright = false,
  animateContent = true,
  breadcrumb,
  eyebrow,
  intro,
  showRule = true,
  titleClassName,
  title,
  visual,
}: PageHeaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const accentStart = accent
    ? title.toLowerCase().indexOf(accent.toLowerCase())
    : -1;
  const accentEnd = accentStart + (accent?.length ?? 0);
  const titleMotion = animateContent
    ? {
        initial: shouldReduceMotion ? false : "hidden",
        animate: "visible",
        variants: reveal,
        transition: {
          duration: shouldReduceMotion ? 0 : durations.medium,
          ease: easing,
        },
      }
    : { initial: false as const };
  const introMotion = animateContent
    ? {
        initial: shouldReduceMotion ? false : "hidden",
        animate: "visible",
        variants: reveal,
        transition: {
          duration: shouldReduceMotion ? 0 : durations.medium,
          ease: easing,
          delay: shouldReduceMotion ? 0 : 0.12,
        },
      }
    : { initial: false as const };

  return (
    <Section className="!pb-12 !pt-28 md:!pb-16 md:!pt-36">
      <div
        className={
          visual ? "grid items-start gap-10 lg:grid-cols-12 lg:gap-12" : ""
        }
      >
        <div className={visual ? "lg:col-span-7" : ""}>
          {breadcrumb ? <div className="mb-5">{breadcrumb}</div> : null}
          {eyebrow ? (
            <div className="mb-4 text-eyebrow font-semibold uppercase tracking-wide text-brand">
              {eyebrow}
            </div>
          ) : null}
          <motion.h1
            className={`${titleClassName ?? "max-w-[18ch]"} font-body text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.035em]`}
            {...titleMotion}
          >
            {accentStart >= 0 ? (
              <>
                {title.slice(0, accentStart)}
                {accentUpright ? (
                  <span className="font-body font-bold not-italic text-highlight">
                    {title.slice(accentStart, accentEnd)}
                  </span>
                ) : (
                  <em className="font-display font-medium italic text-highlight">
                    {title.slice(accentStart, accentEnd)}
                  </em>
                )}
                {title.slice(accentEnd)}
              </>
            ) : (
              title
            )}
          </motion.h1>
          {intro ? (
            <motion.div
              className="mt-6 max-w-[60ch] text-body leading-relaxed text-muted md:mt-8"
              {...introMotion}
            >
              {intro}
            </motion.div>
          ) : null}
        </div>
        {visual ? <div className="lg:col-span-5">{visual}</div> : null}
      </div>
      {showRule ? <Rule className="mt-10 md:mt-12" /> : null}
    </Section>
  );
}
