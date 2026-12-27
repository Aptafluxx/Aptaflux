"use client";

import Image from "next/image";
import { useState, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

type LinkPreviewProps = {
  children: ReactNode;
  image?: string;
  portrait?: boolean;
};

// Small screenshot beside the pointer while a mouse is over a link.
export function LinkPreview({ children, image, portrait }: LinkPreviewProps) {
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const width = portrait ? 130 : 256;
  const height = portrait ? 281 : 160;

  function move(event: PointerEvent) {
    if (!image || event.pointerType !== "mouse") return;
    setPoint({
      x: Math.min(event.clientX + 16, window.innerWidth - width - 12),
      // Above the pointer, or below it when there is no room.
      y: event.clientY - height - 16 > 12 ? event.clientY - height - 16 : event.clientY + 20,
    });
  }

  return (
    <span
      className="inline-block"
      onClick={() => setPoint(null)}
      onPointerEnter={move}
      onPointerLeave={() => setPoint(null)}
      onPointerMove={move}
    >
      {children}
      {point && image
        ? createPortal(
            <span
              aria-hidden="true"
              className="link-preview"
              style={{ left: point.x, top: point.y, width, height }}
            >
              <Image alt="" className="object-cover object-top" fill sizes={`${width}px`} src={image} />
            </span>,
            document.body,
          )
        : null}
    </span>
  );
}
