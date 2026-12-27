"use client";

import { useEffect, useRef } from "react";

// Thin line at the top showing how far through the article the reader is.
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const article = document.querySelector("#main-content article");
    if (!article) return;

    const update = () => {
      const { top, height } = article.getBoundingClientRect();
      const distance = height - window.innerHeight;
      const progress = distance > 0 ? -top / distance : top < 0 ? 1 : 0;
      bar.current?.style.setProperty(
        "transform",
        `scaleX(${Math.min(Math.max(progress, 0), 1)})`,
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div aria-hidden="true" className="reading-progress" ref={bar} />;
}
