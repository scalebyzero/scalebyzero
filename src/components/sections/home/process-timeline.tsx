"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import type { ProcessStep } from "@/types/content";
import { cn } from "@/utils/cn";

/**
 * Timeline whose rail fills as you scroll. Steps light up as the fill passes
 * them. Horizontal on desktop, vertical on mobile.
 */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(progress, "change", (value) => {
    const next = Math.min(steps.length, Math.floor(value * steps.length + 0.35));
    setReached((current) => (current === next ? current : next));
  });

  return (
    <ol ref={ref} className="relative grid gap-10 pl-8 md:grid-cols-4 md:gap-0 md:pt-10 md:pl-0">
      {/* Rails */}
      <div aria-hidden className="absolute top-0 left-[5px] h-full w-px bg-line md:top-[5px] md:left-0 md:h-px md:w-full">
        <motion.div className="h-full w-full origin-top bg-accent md:hidden" style={{ scaleY: progress }} />
        <motion.div className="hidden h-full w-full origin-left bg-accent md:block" style={{ scaleX: progress }} />
      </div>

      {steps.map((step, i) => {
        const active = i < reached;
        return (
          <li key={step.marker} className="relative md:pr-8">
            <span
              aria-hidden
              className={cn(
                "absolute top-1 -left-8 size-[11px] border transition-colors duration-500 md:-top-10 md:left-0",
                active ? "border-accent bg-accent" : "border-line-strong bg-bg",
              )}
            />
            <p
              className={cn(
                "font-mono text-[12px] uppercase tracking-[0.16em] transition-colors duration-500",
                active ? "text-accent" : "text-muted",
              )}
            >
              {step.marker}
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 max-w-[16rem] text-[15px] leading-relaxed text-muted">{step.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
