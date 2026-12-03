export type DeliverableVisualType =
  | "bars"
  | "dashboard"
  | "form"
  | "inbox"
  | "nodes"
  | "notification"
  | "phone"
  | "search";

type DeliverableMiniVisualProps = {
  type: DeliverableVisualType;
};

const shellClass =
  "pointer-events-none absolute bottom-5 right-5 opacity-80";

export function DeliverableMiniVisual({
  type,
}: DeliverableMiniVisualProps) {
  if (type === "form") {
    return (
      <div
        aria-hidden="true"
        className={`${shellClass} w-24 rounded-md border border-line bg-bg-alt p-3`}
      >
        <div className="space-y-2">
          <span className="block h-1 w-3/4 rounded-full bg-muted/40" />
          <span className="block h-1 w-full rounded-full bg-muted/30" />
          <span className="block h-1 w-2/3 rounded-full bg-muted/30" />
        </div>
        <span className="mt-3 block h-3 w-9 rounded-full bg-brand" />
      </div>
    );
  }

  if (type === "search") {
    return (
      <div
        aria-hidden="true"
        className={`${shellClass} flex w-28 items-center gap-2 rounded-full border border-line bg-bg-alt px-3 py-2`}
      >
        <span className="size-3 rounded-full border-2 border-brand" />
        <span className="h-1 w-14 rounded-full bg-muted/40" />
      </div>
    );
  }

  if (type === "bars") {
    return (
      <div
        aria-hidden="true"
        className={`${shellClass} flex h-14 items-end gap-2 rounded-md border border-line bg-bg-alt px-3 py-2`}
      >
        <span className="h-4 w-3 rounded-t bg-brand/40" />
        <span className="h-7 w-3 rounded-t bg-brand/60" />
        <span className="h-5 w-3 rounded-t bg-brand/50" />
        <span className="h-10 w-3 rounded-t bg-brand" />
      </div>
    );
  }

  if (type === "nodes") {
    return (
      <div
        aria-hidden="true"
        className={`${shellClass} flex h-14 w-24 items-center justify-between px-2`}
      >
        <span className="absolute left-5 right-5 top-1/2 h-px bg-brand/60" />
        <span className="relative size-4 rounded-full border-2 border-brand bg-bg-alt" />
        <span className="relative size-4 rounded-full border-2 border-brand bg-brand" />
        <span className="relative size-4 rounded-full border-2 border-brand bg-bg-alt" />
      </div>
    );
  }

  if (type === "inbox") {
    return (
      <div
        aria-hidden="true"
        className={`${shellClass} w-24 rounded-md border border-line bg-bg-alt p-3`}
      >
        <span className="block h-1 w-3/4 rounded-full bg-muted/40" />
        <span className="mt-2 block h-1 w-full rounded-full bg-muted/30" />
        <span className="mt-3 ml-auto block size-3 rounded-full bg-brand" />
      </div>
    );
  }

  if (type === "notification") {
    return (
      <div
        aria-hidden="true"
        className={`${shellClass} w-24 rounded-md border border-line bg-bg-alt p-3`}
      >
        <div className="flex items-center justify-between">
          <span className="h-1 w-12 rounded-full bg-muted/40" />
          <span className="size-2 rounded-full bg-brand" />
        </div>
        <span className="mt-3 block h-1 w-full rounded-full bg-muted/30" />
        <span className="mt-2 block h-1 w-2/3 rounded-full bg-muted/30" />
      </div>
    );
  }

  if (type === "phone") {
    return (
      <div
        aria-hidden="true"
        className={`${shellClass} h-16 w-10 rounded-lg border-2 border-line bg-bg-alt p-1.5`}
      >
        <span className="mx-auto block h-0.5 w-3 rounded-full bg-muted/50" />
        <span className="mt-3 block h-1 w-full rounded-full bg-brand/60" />
        <span className="mt-2 block h-1 w-3/4 rounded-full bg-muted/40" />
        <span className="mt-2 block h-1 w-full rounded-full bg-muted/30" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${shellClass} grid h-14 w-24 grid-cols-2 gap-1 rounded-md border border-line bg-bg-alt p-2`}
    >
      <span className="rounded-sm border border-line bg-bg-raised" />
      <span className="rounded-sm border border-line bg-bg-raised" />
      <span className="col-span-2 flex items-end gap-1 rounded-sm border border-line bg-bg-raised p-1">
        <span className="h-2 w-2 rounded-t bg-brand/50" />
        <span className="h-4 w-2 rounded-t bg-brand" />
        <span className="h-3 w-2 rounded-t bg-brand/70" />
      </span>
    </div>
  );
}
