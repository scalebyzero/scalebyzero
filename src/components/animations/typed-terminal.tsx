"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { TerminalLine } from "@/types/content";
import { cn } from "@/utils/cn";

interface TypedTerminalProps {
  title: string;
  lines: TerminalLine[];
  className?: string;
}

/**
 * A terminal window that types its lines out once visible.
 * Each line's `status` fades in when the line finishes typing.
 * Decorative: hidden from assistive tech, the hero copy carries the message.
 */
export function TypedTerminal({ title, lines, className }: TypedTerminalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);

  /** Cumulative character count at the end of each line. */
  const lineEnds = useMemo(
    () => lines.map((_, i) => lines.slice(0, i + 1).reduce((sum, line) => sum + line.text.length, 0)),
    [lines],
  );
  const total = lineEnds[lineEnds.length - 1] ?? 0;

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let count = 0;
    let timer = 0;
    const ends = new Set(lineEnds);

    const step = () => {
      count += 1;
      setTyped(count);
      if (count >= total) return;
      timer = window.setTimeout(step, ends.has(count) ? 320 : 14 + Math.random() * 26);
    };

    timer = window.setTimeout(step, 500);
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion, lineEnds, total]);

  const shown = reduceMotion ? total : typed;
  const activeLine = lineEnds.findIndex((end) => shown < end);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("border border-line bg-surface shadow-[0_24px_60px_-30px_rgb(0_0_0/0.25)]", className)}
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 bg-line-strong" />
          <span className="size-2.5 bg-line-strong" />
          <span className="size-2.5 bg-accent" />
        </div>
        <span className="font-mono text-[12px] text-muted">{title}</span>
      </div>

      <div className="px-4 py-5 font-mono text-[12.5px] leading-7 sm:text-[13px]">
        {lines.map((line, i) => {
          const start = i === 0 ? 0 : lineEnds[i - 1];
          const visible = Math.max(0, Math.min(line.text.length, shown - start));
          const done = visible === line.text.length;
          const started = shown > start;
          const isActive = i === activeLine || (activeLine === -1 && i === lines.length - 1);

          return (
            <div key={i} className={cn("flex items-center gap-3", !started && i !== 0 && "invisible")}>
              <span className="w-4 shrink-0 text-right text-muted/60 select-none">{i + 1}</span>
              <span className={cn("shrink-0", line.prompt === "$" ? "text-accent" : "text-muted")}>{line.prompt}</span>
              <span className={cn("text-ink", i === lines.length - 1 && done && "font-semibold text-accent")}>
                {line.text.slice(0, visible)}
                {isActive && <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] animate-blink bg-accent" />}
              </span>
              {line.status && (
                <span
                  className={cn(
                    "ml-auto shrink-0 transition-opacity duration-500",
                    done ? "opacity-100" : "opacity-0",
                    line.status.startsWith("✓") ? "text-success" : "text-muted",
                  )}
                >
                  {line.status}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
