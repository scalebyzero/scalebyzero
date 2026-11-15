import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
  /** Gap between items (Tailwind spacing class applied to the track). */
  gapClassName?: string;
}

/**
 * Infinite horizontal ticker. Pure CSS, server-rendered.
 * Pauses on hover; stops under prefers-reduced-motion (global CSS rule).
 */
export function Marquee({ children, duration = 40, className, gapClassName = "gap-12 pr-12" }: MarqueeProps) {
  return (
    <div
      className={cn("group flex overflow-hidden mask-fade-x", className)}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1 || undefined}
          className={cn(
            "flex shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]",
            gapClassName,
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
