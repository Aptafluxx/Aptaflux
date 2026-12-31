import { Code2, Compass, Rocket, Search } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type ProcessStep = {
  number: string;
  title: string;
  text: string;
};

const processIcons = [Search, Compass, Code2, Rocket] as const;

export function ProcessSteps({ steps }: { steps: readonly ProcessStep[] }) {
  return (
    <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => {
        const Icon = processIcons[index];

        return (
          <Reveal
            className={`relative z-10 max-[639px]:grid max-[639px]:grid-cols-[44px_minmax(0,1fr)] max-[639px]:items-start max-[639px]:gap-x-4 ${
              index < steps.length - 1
                ? "max-[639px]:before:absolute max-[639px]:before:left-[21.5px] max-[639px]:before:top-[22px] max-[639px]:before:bottom-[-54px] max-[639px]:before:w-px max-[639px]:before:bg-line sm:before:hidden"
                : ""
            }`}
            delay={index * 0.06}
            key={step.number}
          >
            <p className="font-body text-small font-bold text-brand max-[639px]:col-start-2 max-[639px]:row-start-1 lg:w-11 lg:text-center">
              {step.number}
            </p>
            <div className="relative mt-3 max-[639px]:col-start-1 max-[639px]:row-span-3 max-[639px]:row-start-1 max-[639px]:mt-0 max-[639px]:justify-self-center">
              <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg-raised text-brand">
                <Icon aria-hidden="true" size={20} />
              </div>
              {index < steps.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="absolute left-14 top-1/2 -right-5 hidden h-px bg-line lg:block"
                />
              ) : null}
            </div>
            <h3 className="mt-4 font-body text-h3 font-bold tracking-[-0.02em] max-[639px]:col-start-2 max-[639px]:row-start-2">
              {step.title}
            </h3>
            <p className="mt-2 text-body leading-relaxed text-muted max-[639px]:col-start-2 max-[639px]:row-start-3">
              {step.text}
            </p>
          </Reveal>
        );
      })}
    </div>
  );
}
