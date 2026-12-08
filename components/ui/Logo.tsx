import Image from "next/image";
import type { SVGProps } from "react";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <Image
      alt=""
      className={className}
      height={32}
      src="/brand/favicon-source.png"
      width={32}
    />
  );
}

export function LogoWordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block" }}
      viewBox="-2 0 95 32"
      {...props}
    >
      <text
        fill="currentColor"
        fontFamily="var(--font-body), sans-serif"
        fontSize="24"
        fontWeight="700"
        letterSpacing="-1.2"
        x="0"
        y="23"
      >
        Aptaflux
      </text>
    </svg>
  );
}

export function Logo({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center leading-none ${compact ? "gap-2" : "gap-2.5"} ${className}`}
    >
      <LogoMark
        className={`shrink-0 object-contain overflow-visible ${
          compact ? "h-6 w-6" : "h-8 w-8"
        }`}
      />
      <LogoWordmark
        className={`shrink-0 ${
          compact ? "h-[18px] w-auto" : "h-[22px] w-auto"
        }`}
      />
      <span className="sr-only">Aptaflux</span>
    </span>
  );
}
