"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ComponentType, ReactNode } from "react";
import { ServiceAutomation } from "@/components/art/ServiceAutomation";
import { ServiceConversion } from "@/components/art/ServiceConversion";
import { ServicePlatform } from "@/components/art/ServicePlatform";

const serviceArt: Record<string, ComponentType<{ className?: string }>> = {
  "Conversion Engine": ServiceConversion,
  "Business Automation System": ServiceAutomation,
  "Digital Operations Platform": ServicePlatform,
};

type ServiceStageProps = {
  children?: ReactNode;
  className?: string;
  footer?: ReactNode;
  isActive?: boolean;
  serviceName: string;
};

export function ServiceStage({
  children,
  className = "",
  footer,
  isActive = true,
  serviceName,
}: ServiceStageProps) {
  const shouldReduceMotion = useReducedMotion();
  const Illustration = serviceArt[serviceName];

  if (!Illustration) {
    throw new Error(`Missing service illustration for "${serviceName}".`);
  }

  return (
    <div
      className={`services-stage relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-bg-alt ${className}`}
    >
      <div aria-hidden="true" className="services-stage-grid" />
      <div aria-hidden="true" className="services-stage-glow" />
      <div
        className={`relative z-10 min-w-0 ${
          children
            ? "grid flex-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_0.9fr]"
            : "flex flex-1 items-center justify-center"
        }`}
      >
        {children ? <div className="min-w-0">{children}</div> : null}
        <div
          className={`relative flex aspect-[4/3] w-full min-w-0 items-center justify-center ${
            children
              ? "lg:aspect-auto lg:min-h-[260px]"
              : "lg:aspect-auto lg:min-h-0 lg:flex-1"
          }`}
        >
          {isActive ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="flex w-[90%] max-w-[480px] items-center justify-center"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                ease: "easeOut",
              }}
            >
              <Illustration className="!h-auto w-full" />
            </motion.div>
          ) : null}
        </div>
      </div>
      {footer ? (
        <div className="relative z-10 border-t border-line p-4 lg:mt-auto">
          {footer}
        </div>
      ) : null}
    </div>
  );
}
