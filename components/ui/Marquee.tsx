"use client";

import {
  siDart,
  siFirebase,
  siFlutter,
  siNextdotjs,
  siReact,
  siTypescript,
} from "simple-icons";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { homeContent } from "@/content/home";

const icons = [
  siFlutter,
  siDart,
  siNextdotjs,
  siReact,
  siTypescript,
  siFirebase,
] as const;
const technologies = homeContent.technologies.names.map((name, index) => ({
  name,
  icon: icons[index],
}));

export function Marquee({
  className = "",
  static: staticLayout = false,
}: {
  className?: string;
  static?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (staticLayout || reducedMotion) return;

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const updateDistance = () => {
      const distance = Math.min(0, viewport.clientWidth - track.scrollWidth);
      track.style.setProperty("--tech-marquee-distance", `${distance}px`);
    };

    updateDistance();
    const observer = new ResizeObserver(updateDistance);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [reducedMotion, staticLayout]);

  return (
    <div
      aria-label={technologies.map(({ name }) => name).join(", ")}
      className={`tech-marquee-viewport ${staticLayout ? "tech-marquee-static" : reducedMotion ? "tech-marquee-reduced" : ""} ${className}`}
      ref={viewportRef}
      role="group"
    >
      <ul
        className={`tech-marquee-track flex items-center ${
          staticLayout
            ? "w-full flex-wrap gap-x-10 gap-y-6"
            : "w-max gap-10"
        }`}
        ref={trackRef}
      >
        {technologies.map(({ name, icon }) => (
          <li className="flex shrink-0 items-center gap-3" key={name}>
            <svg
              aria-hidden="true"
              className="h-7 w-7 fill-current opacity-80"
              viewBox="0 0 24 24"
            >
              <path d={icon.path} />
            </svg>
            <span className="whitespace-nowrap font-body text-h3 font-bold tracking-[-0.02em]">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
