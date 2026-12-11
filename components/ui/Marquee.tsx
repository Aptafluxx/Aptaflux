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

function TechnologyItems() {
  return technologies.map(({ name, icon }) => (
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
  ));
}

export function Marquee({
  className = "",
  static: staticLayout = false,
}: {
  className?: string;
  static?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const isStatic = staticLayout || reducedMotion;

  return (
    <div
      aria-label={technologies.map(({ name }) => name).join(", ")}
      className={`tech-marquee-viewport ${staticLayout ? "tech-marquee-static" : reducedMotion ? "tech-marquee-reduced" : ""} ${className}`}
      role="group"
    >
      <div className="tech-marquee-track flex w-max items-center">
        <ul className="tech-marquee-group flex shrink-0 items-center gap-10 pr-10">
          <TechnologyItems />
        </ul>
        {!isStatic ? (
          <ul
            aria-hidden="true"
            className="tech-marquee-group tech-marquee-duplicate flex shrink-0 items-center gap-10 pr-10"
          >
            <TechnologyItems />
          </ul>
        ) : null}
      </div>
    </div>
  );
}
