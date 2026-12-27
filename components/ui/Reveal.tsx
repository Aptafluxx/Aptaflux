"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "left" | "right";
};

export function Reveal({ children, className, delay = 0, from }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    // Slide-ins wait off to the side; set here so content shows without JS.
    if (from) element.dataset.revealed ??= "false";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.revealed = "true";
        observer.unobserve(element);
      },
      { rootMargin: "-80px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [from]);

  const style = { "--reveal-delay": `${delay}s` } as CSSProperties;

  return (
    <div className={`scroll-reveal ${className ?? ""}`} data-from={from} ref={ref} style={style}>
      {children}
    </div>
  );
}
