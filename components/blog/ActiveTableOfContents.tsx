"use client";

import { useEffect, useState } from "react";

type TableOfContentsItem = {
  id: string;
  text: string;
};

type ActiveTableOfContentsProps = {
  items: readonly TableOfContentsItem[];
};

export function ActiveTableOfContents({
  items,
}: ActiveTableOfContentsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map(({ id }) => document.getElementById(id))
      .filter((heading): heading is HTMLElement => heading !== null);

    if (headings.length === 0) {
      return;
    }

    const updateActiveHeading = () => {
      const threshold = window.innerHeight * 0.28;
      const visibleHeadings = headings.filter(
        (heading) => heading.getBoundingClientRect().top <= threshold,
      );
      const activeHeading =
        visibleHeadings[visibleHeadings.length - 1] ?? headings[0];

      setActiveId(activeHeading.id);
    };

    const observer = new IntersectionObserver(updateActiveHeading, {
      rootMargin: "-28% 0px -68% 0px",
      threshold: 0,
    });

    headings.forEach((heading) => observer.observe(heading));
    updateActiveHeading();

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page">
      <h2 className="text-small font-semibold text-muted">On this page</h2>
      <ul className="mt-4 space-y-3 border-l border-line pl-4">
        {items.map((item) => {
          const isActive = item.id === activeId;

          return (
            <li key={item.id}>
              <a
                aria-current={isActive ? "location" : undefined}
                className={`block text-small leading-relaxed outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                  isActive
                    ? "font-semibold text-brand [[data-theme=dark]_&]:text-accent"
                    : "text-muted hover:text-brand [[data-theme=dark]_&]:hover:text-accent"
                }`}
                href={`#${item.id}`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
