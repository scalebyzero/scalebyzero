import type { ProductStatus } from "@/types/content";
import { cn } from "@/utils/cn";

const STATUS: Record<ProductStatus, { label: string; dot: string }> = {
  live: { label: "Live", dot: "bg-success" },
  beta: { label: "Beta", dot: "bg-warning" },
  soon: { label: "Coming soon", dot: "bg-muted" },
};

/** Product availability pill with a pulsing dot for live products. */
export function StatusBadge({ status, className }: { status: ProductStatus; className?: string }) {
  const { label, dot } = STATUS[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-line bg-surface px-2 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-2",
        className,
      )}
    >
      <span className="relative flex size-1.5">
        {status === "live" && <span className={cn("absolute inset-0 animate-ping rounded-full opacity-60", dot)} />}
        <span className={cn("relative size-1.5 rounded-full", dot)} />
      </span>
      {label}
    </span>
  );
}
