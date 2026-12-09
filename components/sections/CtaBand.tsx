import { Mail } from "lucide-react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { PillEyebrow } from "@/components/ui/PillEyebrow";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";
import { site } from "@/content/site";

type CtaBandProps = {
  title?: string;
  text?: string;
  buttonLabel?: string;
  secondaryButtonLabel?: string;
  secondaryHref?: string;
  stackActionsOnMobile?: boolean;
};

const mobileActionClass =
  "max-[639px]:!h-12 max-[639px]:!min-h-12 max-[639px]:w-full max-[639px]:justify-between max-[639px]:whitespace-nowrap max-[639px]:text-left";

export function CtaBand({
  title,
  text,
  buttonLabel,
  secondaryButtonLabel,
  secondaryHref,
  stackActionsOnMobile = false,
}: CtaBandProps = {}) {
  const { cta } = homeContent;
  const { contact, email } = site;
  const { heading: stepsHeading, steps } = contact.whatHappensNext;

  return (
    <Section
      className="cta-band relative isolate overflow-hidden"
      containerClassName="relative z-10"
      tone="brand"
    >
      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <PillEyebrow className="!border-band-fg/30 !bg-band-fg/10 !text-band-fg">
            {cta.eyebrow}
          </PillEyebrow>
          <h2
            className="mt-3 font-body text-h2 font-bold tracking-[-0.02em]"
            data-theme="dark"
          >
            {title ?? cta.title}
          </h2>
          <p className="mt-4 max-w-[48ch] text-body text-band-fg">
            {text ?? cta.intro}
          </p>
          <div
            className={`mt-6 max-[639px]:flex max-[639px]:w-full max-[639px]:flex-col max-[639px]:gap-3 ${
              stackActionsOnMobile
                ? "flex flex-col gap-3 md:flex-row md:items-baseline"
                : ""
            }`}
          >
            <ArrowButton
              className={`${
                stackActionsOnMobile
                  ? "!h-12 !min-h-12 w-full justify-between whitespace-nowrap md:w-auto"
                  : ""
              } ${mobileActionClass} !border-band-button-bg !bg-band-button-bg !text-band-button-fg hover:!-translate-y-px hover:!border-band-button-bg hover:!bg-band-button-bg hover:!text-band-button-fg`}
              circleClassName="!bg-band-button-fg/15 !text-band-button-fg"
              href="/contact"
            >
              {buttonLabel ?? cta.action}
            </ArrowButton>
            <ArrowButton
              className={`${
                stackActionsOnMobile
                  ? "!h-12 !min-h-12 w-full justify-between whitespace-nowrap md:w-auto"
                  : "ml-2 max-[639px]:ml-0"
              } ${mobileActionClass} !border-band-fg/40 !bg-transparent !text-band-fg hover:!border-band-fg hover:!bg-band-fg/10`}
              circleClassName="!bg-band-fg/10 !text-band-fg"
              href={secondaryHref ?? "/services"}
              variant="ghost"
            >
              {secondaryButtonLabel ?? cta.secondaryAction}
            </ArrowButton>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-small text-band-fg">
            <a className="inline-flex items-center gap-2 font-semibold" href={`mailto:${email}`}>
              <Mail aria-hidden="true" size={17} />
              {email}
            </a>
            <span>{contact.replyText}</span>
          </div>
        </div>
        <div className="rounded-[20px] border border-band-fg/18 bg-band-fg/8 p-7 md:col-span-5">
          <h3 className="font-body text-h3 font-bold" data-theme="dark">
            {stepsHeading}
          </h3>
          <ol className="relative mt-5 space-y-5">
            <span aria-hidden="true" className="absolute bottom-5 left-[17px] top-5 w-0.5 bg-band-fg/25" />
            {steps.map((step, index) => (
              <li className="relative flex gap-4" key={step.title}>
                <span className="z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-body text-small font-bold text-brand-fg">0{index + 1}</span>
                <div className="pt-1">
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-band-fg">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
