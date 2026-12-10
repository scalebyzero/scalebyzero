import type { CSSProperties } from "react";
import type { ProductVisual } from "@/types/content";
import { cn } from "@/utils/cn";

/**
 * Illustrated, animated product previews built from plain elements, so the
 * site ships without screenshots. Swap for real screenshots via next/image
 * when you have them (see docs/content-guide.md).
 */
export function ProductMock({ visual, className }: { visual: ProductVisual; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative overflow-hidden border border-line bg-surface bg-dots p-6 md:p-8", className)}
    >
      {visual === "agent" && <AgentMock />}
      {visual === "mobile" && <MobileMock />}
      {visual === "dashboard" && <DashboardMock />}
      {visual === "match" && <MatchMock />}
    </div>
  );
}

function Bar({ className }: { className?: string }) {
  return <span className={cn("block h-2 bg-line", className)} />;
}

function AgentMock() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-3">
      <div className="ml-auto max-w-[75%] border border-line bg-surface-2 px-4 py-3">
        <Bar className="w-40" />
        <Bar className="mt-2 w-24" />
      </div>
      <div className="max-w-[85%] border border-accent/30 bg-accent-soft px-4 py-3">
        <div className="mb-2 flex items-center gap-2">
          <span className="size-2 bg-accent" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">agent</span>
        </div>
        <Bar className="w-52 bg-accent/20" />
        <Bar className="mt-2 w-44 bg-accent/20" />
        <Bar className="mt-2 w-28 bg-accent/20" />
      </div>
      <div className="ml-auto max-w-[75%] border border-line bg-surface-2 px-4 py-3">
        <Bar className="w-32" />
      </div>
      <div className="flex w-fit items-center gap-1.5 border border-accent/30 bg-accent-soft px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-bounce bg-accent"
            style={{ animationDelay: `${i * 0.15}s` } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}

function MobileMock() {
  return (
    <div className="mx-auto w-48 animate-float border border-line-strong bg-bg p-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)]">
      <div className="mx-auto mb-3 h-1.5 w-12 bg-line-strong" />
      <div className="bg-accent p-3">
        <Bar className="w-16 bg-white/60" />
        <span className="mt-3 block text-lg font-semibold text-accent-ink">4 jobs today</span>
      </div>
      <div className="mt-2 flex flex-col gap-2">
        {["bg-success", "bg-warning", "bg-line-strong", "bg-line-strong"].map((dot, i) => (
          <div key={i} className="flex items-center gap-2 border border-line bg-surface p-2.5">
            <span className={cn("size-2 shrink-0", dot)} />
            <span className="flex-1">
              <Bar className="w-20" />
              <Bar className="mt-1.5 w-12 bg-line/70" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const STATS = [
  ["PAC", 82],
  ["SHO", 76],
  ["PAS", 88],
  ["DEF", 64],
] as const;

/** A player card with sample ratings. */
function MatchMock() {
  return (
    <div className="mx-auto w-48 animate-float border border-line-strong bg-surface shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)]">
      <div className="bg-accent p-4 text-accent-ink">
        <span className="font-mono text-[10px] uppercase tracking-widest">player card</span>
        <span className="mt-2 block text-4xl font-semibold tracking-tight">84</span>
        <Bar className="mt-3 w-24 bg-white/60" />
      </div>
      <div className="grid grid-cols-2 gap-px bg-line">
        {STATS.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between bg-surface p-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{label}</span>
            <span className="text-lg font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const BARS = [38, 52, 46, 64, 58, 72, 66, 84, 78, 92];

function DashboardMock() {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        {["MRR", "Active", "Churn"].map((label, i) => (
          <div key={label} className="border border-line bg-surface p-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{label}</span>
            <span className={cn("mt-1 block text-lg font-semibold", i === 0 && "text-accent")}>
              {["+18%", "2.4k", "1.2%"][i]}
            </span>
          </div>
        ))}
      </div>
      <div className="flex h-36 items-end gap-2 border border-line bg-surface p-3">
        {BARS.map((height, i) => (
          <span
            key={i}
            className={cn("flex-1 origin-bottom animate-rise", i === BARS.length - 1 ? "bg-accent" : "bg-accent/25")}
            style={{ height: `${height}%`, animationDelay: `${i * 0.06}s` }}
          />
        ))}
      </div>
    </div>
  );
}
