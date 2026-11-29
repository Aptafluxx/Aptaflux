import type { ReactNode } from "react";

type PillEyebrowProps = {
  children: ReactNode;
  className?: string;
};

export function PillEyebrow({ children, className = "" }: PillEyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wide text-brand ${className}`}
    >
      <span
        aria-hidden="true"
        className="hero-eyebrow-dot size-1.5 rounded-full bg-accent"
      />
      {children}
    </span>
  );
}
