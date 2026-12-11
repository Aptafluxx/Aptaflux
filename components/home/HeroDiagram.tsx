import type { LucideIcon } from "lucide-react";
import {
  Database,
  Globe,
  Plug,
  Server,
  Smartphone,
  Users,
} from "lucide-react";

type DiagramNode =
  | "customers"
  | "website"
  | "mobile-app"
  | "connected-system"
  | "integrations"
  | "business-data";
type DiagramSequence = "platforms" | "system" | "infrastructure";

const description =
  "Websites and apps work together through one connected business system.";

type DiagramCardProps = {
  icon: LucideIcon;
  node: DiagramNode;
  title: string;
  subtitle: string;
  emphasized?: boolean;
  keepSubtitleOnOneLine?: boolean;
};

function DiagramCard({
  icon: Icon,
  node,
  title,
  subtitle,
  emphasized = false,
  keepSubtitleOnOneLine = false,
}: DiagramCardProps) {
  return (
    <div
      className={`hero-diagram-node flex items-center gap-3 rounded-2xl border px-4 ${
        emphasized
          ? "min-h-[88px] border-band bg-band py-3 text-band-fg"
          : "min-h-[80px] border-line bg-card py-2.5 text-fg"
      }`}
      data-node={node}
      tabIndex={0}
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

type DiagramConnectorProps = {
  direction: "split" | "merge";
  centerNode: DiagramNode;
  firstNode: DiagramNode;
  secondNode: DiagramNode;
  mobileConnects: string;
  sequence: DiagramSequence;
};

function DiagramConnector({
  direction,
  centerNode,
  firstNode,
  secondNode,
  mobileConnects,
  sequence,
}: DiagramConnectorProps) {
  const paths =
    direction === "split"
      ? [
          { d: "M160 0V7", connects: centerNode },
          { d: "M160 7H80", connects: firstNode },
          { d: "M160 7H240", connects: secondNode },
          { d: "M80 7V22M76 18L80 22L84 18", connects: firstNode },
          { d: "M240 7V22M236 18L240 22L244 18", connects: secondNode },
        ]
      : [
          { d: "M80 0V7H160", connects: firstNode },
          { d: "M240 0V7H160", connects: secondNode },
          {
            d: "M160 7V22M156 18L160 22L164 18",
            connects: centerNode,
          },
        ];

  return (
    <>
      <svg
        aria-hidden="true"
        className="hero-diagram-connector hidden h-6 w-[calc(100%+8px)] -mx-1 sm:block"
        fill="none"
        focusable="false"
        preserveAspectRatio="none"
        viewBox="0 0 320 28"
      >
        {paths.map(({ d, connects }, index) => (
          <path
            d={d}
            data-connects={connects}
            data-sequence={sequence}
            key={`${connects}-${index}`}
            pathLength={1}
            stroke="rgb(var(--line) / 0.7)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1"
          />
        ))}
      </svg>
      <svg
        aria-hidden="true"
        className="hero-diagram-mobile-connector h-5 w-full sm:hidden"
        fill="none"
        focusable="false"
        viewBox="0 0 320 24"
      >
        <path
          d="M160 0V18M156 14L160 18L164 14"
          data-connects={mobileConnects}
          data-sequence={sequence}
          pathLength={1}
          stroke="rgb(var(--line) / 0.7)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1"
        />
      </svg>
    </>
  );
}

function MobileConnector({
  connects,
  sequence,
}: {
  connects: string;
  sequence: DiagramSequence;
}) {
  return (
    <svg
      aria-hidden="true"
      className="hero-diagram-mobile-connector h-5 w-full sm:hidden"
      fill="none"
      focusable="false"
      viewBox="0 0 320 24"
    >
      <path
        d="M160 0V18M156 14L160 18L164 14"
        data-connects={connects}
        data-sequence={sequence}
        pathLength={1}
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
      <header className="hero-diagram-header mb-4">
        <h2 className="font-body text-[18px] font-semibold leading-6 text-fg">
          One connected system
        </h2>
        <p className="mt-1 text-[16px] leading-relaxed text-muted">
          Websites and apps work together through one connected business system.
        </p>
      </header>

      <div
        aria-label={description}
        className="hero-diagram-flow flex flex-col"
        role="group"
      >
        <div className="mx-auto w-full max-w-[272px]">
          <DiagramCard
            icon={Users}
            node="customers"
            subtitle="Interact with your business"
            title="Your customers"
          />
        </div>

        <DiagramConnector
          centerNode="customers"
          direction="split"
          firstNode="website"
          mobileConnects="customers website"
          secondNode="mobile-app"
          sequence="platforms"
        />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <DiagramCard
            icon={Globe}
            node="website"
            subtitle="Browse and enquire"
            title="Website"
          />
          <MobileConnector
            connects="website mobile-app"
            sequence="platforms"
          />
          <DiagramCard
            icon={Smartphone}
            node="mobile-app"
            subtitle="Access services on the go"
            title="Mobile app"
          />
        </div>

        <DiagramConnector
          centerNode="connected-system"
          direction="merge"
          firstNode="website"
          mobileConnects="mobile-app connected-system"
          secondNode="mobile-app"
          sequence="system"
        />

        <DiagramCard
          emphasized
          icon={Server}
          node="connected-system"
          subtitle="Backend, business logic and APIs"
          title="Your connected system"
        />

        <DiagramConnector
          centerNode="connected-system"
          direction="split"
          firstNode="integrations"
          mobileConnects="connected-system integrations"
          secondNode="business-data"
          sequence="infrastructure"
        />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <DiagramCard
            keepSubtitleOnOneLine
            icon={Plug}
            node="integrations"
            subtitle="Payments, email, CRM"
            title="Integrations"
          />
          <MobileConnector
            connects="integrations business-data"
            sequence="infrastructure"
          />
          <DiagramCard
            icon={Database}
            node="business-data"
            subtitle="Customers, orders, bookings"
            title="Business data"
          />
        </div>
      </div>
    </section>
  );
}
