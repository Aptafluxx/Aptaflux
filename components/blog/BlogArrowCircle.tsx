import { ArrowCircle } from "@/components/ui/ArrowCircle";

type BlogArrowCircleProps = {
  className?: string;
};

export function BlogArrowCircle({ className = "" }: BlogArrowCircleProps) {
  return (
    <span aria-hidden="true" className={className}>
      <ArrowCircle className="!size-9 !bg-bg-alt !text-brand !transition-[background-color,color,transform] !duration-150 group-hover:!bg-brand group-hover:!text-brand-fg [[data-theme=dark]_&]:!bg-bg-raised [[data-theme=dark]_&]:!text-accent [[data-theme=dark]_.group:hover_&]:!bg-accent [[data-theme=dark]_.group:hover_&]:!text-brand-fg group-focus-visible:!bg-brand group-focus-visible:!text-brand-fg [[data-theme=dark]_.group:focus-visible_&]:!bg-accent [[data-theme=dark]_.group:focus-visible_&]:!text-brand-fg motion-reduce:!transition-none" />
    </span>
  );
}
