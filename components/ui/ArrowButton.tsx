import type { ReactNode } from "react";
import { ArrowCircle } from "@/components/ui/ArrowCircle";
import { Button } from "@/components/ui/Button";

type ArrowButtonProps = {
  children: ReactNode;
  className?: string;
  circleClassName?: string;
  href: string;
  variant?: "primary" | "ghost";
};

export function ArrowButton({
  children,
  className = "",
  circleClassName = "",
  href,
  variant = "primary",
}: ArrowButtonProps) {
  return (
    <Button
      className={`group !rounded-full gap-3 pr-2.5 ${className}`}
      href={href}
      variant={variant}
    >
      {children}
      <ArrowCircle className={circleClassName} />
    </Button>
  );
}
