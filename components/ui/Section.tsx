import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { PillEyebrow } from "@/components/ui/PillEyebrow";
import { Rule } from "@/components/ui/Rule";

type SectionProps = Omit<
  ComponentPropsWithoutRef<"section">,
  "children" | "title"
> & {
  children: ReactNode;
  containerClassName?: string;
  fullBleedContent?: boolean;
  eyebrow?: ReactNode;
  eyebrowPill?: boolean;
  intro?: ReactNode;
  title?: string;
  titleContent?: ReactNode;
  tone?: "base" | "alt" | "raised" | "brand";
  topRule?: boolean;
};

export function Section({
  children,
  className = "",
  containerClassName = "",
  fullBleedContent = false,
  eyebrow,
  eyebrowPill = false,
  intro,
  title,
  titleContent,
  tone = "base",
  topRule = false,
  ...sectionProps
}: SectionProps) {
  return (
    <section
      className={`bg-[rgb(var(--section-background))] py-14 text-[rgb(var(--section-fg))] md:py-20 lg:py-24 ${className}`}
      data-tone={tone}
      {...sectionProps}
    >
      <Container className={containerClassName}>
        {topRule ? <Rule className="mb-8" /> : null}
        {eyebrow || title || intro ? (
          <div className="mb-8 max-w-3xl md:mb-10">
            {eyebrow ? (
              eyebrowPill ? (
                <div className="mb-3">
                  <PillEyebrow
                    className={
                      tone === "brand"
                        ? "!border-band-fg/30 !bg-band-fg/10 !text-band-fg"
                        : ""
                    }
                  >
                    {eyebrow}
                  </PillEyebrow>
                </div>
              ) : (
                <p
                  className={`mb-3 text-eyebrow font-semibold uppercase ${
                    tone === "raised"
                      ? "text-brand"
                      : tone === "brand"
                        ? "text-brand-fg"
                        : "text-brand"
                  }`}
                >
                  {eyebrow}
                </p>
              )
            ) : null}
            {title ? (
              <h2
                className="font-body text-h2 font-bold tracking-[-0.02em]"
                data-theme={tone === "brand" ? "dark" : undefined}
              >
                {titleContent ?? title}
              </h2>
            ) : null}
            {intro ? <div className="mt-4 max-w-[60ch] text-body text-[rgb(var(--section-muted))]">{intro}</div> : null}
          </div>
        ) : null}
        {!fullBleedContent ? children : null}
      </Container>
      {fullBleedContent ? children : null}
    </section>
  );
}
