import { ArrowButton } from "@/components/ui/ArrowButton";
import { Button } from "@/components/ui/Button";
import { HeroFlow } from "@/components/home/HeroFlow";
import { LazyMarquee } from "@/components/ui/LazyMarquee";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";

export function Hero() {
  const { hero } = homeContent;
  const [titleText, highlightedText] = hero.title.split(
    /(digital opportunities\.)/,
  );

  return (
    <Section
      className="!pt-[104px] overflow-x-clip lg:!pt-[120px]"
      tone="base"
    >
      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-12">
        <div className="min-w-0">
          <h1 className="w-full text-balance font-body text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-fg">
            {titleText}
            <span className="text-highlight">{highlightedText}</span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-body leading-relaxed text-muted">
            {hero.intro}
          </p>
          <div className="mt-7 flex w-full flex-col gap-3 lg:flex-row">
            <ArrowButton className="w-full lg:w-auto" href="/contact">
              {hero.primaryAction}
            </ArrowButton>
            <Button
              className="w-full !rounded-full lg:w-auto"
              href="/services"
              variant="ghost"
            >
              {hero.secondaryAction}
            </Button>
          </div>
        </div>
        <div className="hero-flow-bleed w-full min-w-0">
          <HeroFlow />
        </div>
        <div className="w-full rounded-3xl border border-line bg-raised px-5 py-4 lg:col-span-2">
          <p className="mb-3 text-center text-small text-muted">
            Technologies we work with
          </p>
          <LazyMarquee className="hero-tech-marquee opacity-65" />
        </div>
      </div>
    </Section>
  );
}
