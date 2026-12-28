"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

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
  as: Tag = "div",
}: HomeScrollRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      // Never hide something the reader can already see.
      element.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }

    element.dataset.homeReveal = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.homeReveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -40px" },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.homeReveal;
    };
  }, []);

  return (
    <Tag
      className={`${Tag === "span" ? "inline-block" : ""} ${className ?? ""}`}
      ref={(element: HTMLElement | null) => {
        ref.current = element;
      }}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
