import type { LucideIcon } from "lucide-react";

type IconBadgeProps = {
  icon: LucideIcon;
  size?: "default" | "large";
};

export function IconBadge({ icon: Icon, size = "default" }: IconBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={`ui-icon-badge inline-flex shrink-0 items-center justify-center rounded-lg ${
        size === "large" ? "h-14 w-14" : "h-11 w-11"
      }`}
    >
      <Icon size={size === "large" ? 28 : 22} strokeWidth={1.75} />
    </span>
  );
}
