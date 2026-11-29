import type { ReactNode } from "react";
import { ArrowCircle } from "@/components/ui/ArrowCircle";
import { Button } from "@/components/ui/Button";

type ArrowButtonProps = {
  children: ReactNode;
  className?: string;
  circleClassName?: string;
  href: string;
};

export function ArrowButton({
  children,
  className = "",
  circleClassName = "",
  href,
}: ArrowButtonProps) {
  return (
    <Button
      className={`group !rounded-full gap-3 pr-2.5 ${className}`}
      href={href}
    >
      {children}
      <ArrowCircle className={circleClassName} />
    </Button>
  );
}
