import type { LucideIcon } from "lucide-react";
import {
  Database,
  Globe,
  Plug,
  Server,
  Smartphone,
  Users,
} from "lucide-react";

const description =
  "Websites and apps work together through one connected business system.";

type DiagramCardProps = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  emphasized?: boolean;
  keepSubtitleOnOneLine?: boolean;
};

function DiagramCard({
  icon: Icon,
  title,
  subtitle,
  emphasized = false,
  keepSubtitleOnOneLine = false,
}: DiagramCardProps) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border px-4 ${
        emphasized
          ? "min-h-[88px] border-band bg-band py-3 text-band-fg"
          : "min-h-[80px] border-line bg-card py-2.5 text-fg"
      }`}
    >
      <Icon
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
        strokeWidth={1.75}
      />
      <div className="min-w-0">
        <p className="font-body text-[17px] font-semibold leading-6">
          {title}
        </p>
        <p
          className={`mt-0.5 text-small leading-snug ${
            emphasized ? "text-band-fg/80" : "text-muted"
          } ${keepSubtitleOnOneLine ? "xl:whitespace-nowrap" : ""}`}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function DiagramConnector({ direction }: { direction: "split" | "merge" }) {
  const paths =
    direction === "split"
      ? "M160 0V7M80 7H240M80 7V22M240 7V22M76 18L80 22L84 18M236 18L240 22L244 18"
      : "M80 0V7M240 0V7M80 7H240M160 7V22M156 18L160 22L164 18";

  return (
    <>
      <svg
        aria-hidden="true"
        className="hidden h-6 w-[calc(100%+8px)] -mx-1 sm:block"
        fill="none"
        focusable="false"
        preserveAspectRatio="none"
        viewBox="0 0 320 28"
      >
        <path
          d={paths}
          stroke="rgb(var(--line) / 0.7)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="h-5 w-full sm:hidden"
        fill="none"
        focusable="false"
        viewBox="0 0 320 24"
      >
        <path
          d="M160 0V18M156 14L160 18L164 14"
          stroke="rgb(var(--line) / 0.7)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1"
        />
      </svg>
    </>
  );
}

function MobileConnector() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-full sm:hidden"
      fill="none"
      focusable="false"
      viewBox="0 0 320 24"
    >
      <path
        d="M160 0V18M156 14L160 18L164 14"
        stroke="rgb(var(--line) / 0.7)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1"
      />
    </svg>
  );
}

export function HeroDiagram() {
  return (
    <section className="w-full rounded-3xl border border-line bg-raised p-4 lg:p-6">
      <header className="mb-4">
        <h2 className="font-body text-[18px] font-semibold leading-6 text-fg">
          One connected system
        </h2>
        <p className="mt-1 text-[16px] leading-relaxed text-muted">
          Websites and apps work together through one connected business system.
        </p>
      </header>

      <div
        aria-label={description}
        className="flex flex-col"
        role="group"
      >
        <div className="mx-auto w-full max-w-[272px]">
          <DiagramCard
            icon={Users}
            subtitle="Interact with your business"
            title="Your customers"
          />
        </div>

        <DiagramConnector direction="split" />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <DiagramCard
            icon={Globe}
            subtitle="Browse and enquire"
            title="Website"
          />
          <MobileConnector />
          <DiagramCard
            icon={Smartphone}
            subtitle="Access services on the go"
            title="Mobile app"
          />
        </div>

        <DiagramConnector direction="merge" />

        <DiagramCard
          emphasized
          icon={Server}
          subtitle="Backend, business logic and APIs"
          title="Your connected system"
        />

        <DiagramConnector direction="split" />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <DiagramCard
            keepSubtitleOnOneLine
            icon={Plug}
            subtitle="Payments, email, CRM"
            title="Integrations"
          />
          <MobileConnector />
          <DiagramCard
            icon={Database}
            subtitle="Customers, orders, bookings"
            title="Business data"
          />
        </div>
      </div>
    </section>
  );
}
