import { ArrowRight } from "lucide-react";

type ArrowCircleProps = {
  className?: string;
};

export function ArrowCircle({ className = "" }: ArrowCircleProps) {
  return (
    <span
      className={`inline-flex size-8 items-center justify-center rounded-full bg-brand-fg/15 text-brand-fg transition-transform duration-200 group-hover:translate-x-0.5 ${className}`}
    >
      <ArrowRight aria-hidden="true" size={16} />
    </span>
  );
}
