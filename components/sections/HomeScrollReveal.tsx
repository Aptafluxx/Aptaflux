"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationControls,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import type { ReactNode } from "react";

type HomeScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "span";
};

export function HomeScrollReveal({
  children,
  className,
  delay = 0,
  as = "div",
}: HomeScrollRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const controls = useAnimationControls();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      controls.set("visible");
      return;
    }

    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    controls.set("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        void controls.start("visible");
        observer.unobserve(element);
      },
      { rootMargin: "-80px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [controls, shouldReduceMotion]);

  const variants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", delay },
    },
  };
  const setRef = (element: HTMLElement | null) => {
    ref.current = element;
  };
  const elementProps = {
    animate: controls,
    className,
    initial: "visible" as const,
    ref: setRef,
    style: as === "span" ? { display: "inline-block" } : undefined,
    variants,
  };

  return as === "span" ? (
    <motion.span {...elementProps}>{children}</motion.span>
  ) : (
    <motion.div {...elementProps}>{children}</motion.div>
  );
}
