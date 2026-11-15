"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { EASE_OUT_EXPO } from "@/utils/motion";

interface CountUpProps {
  value: number;
  /** Starting number. Set it above `value` to count down (e.g. 6 → 0). */
  from?: number;
  prefix?: string;
  suffix?: string;
  /** Seconds. */
  duration?: number;
  className?: string;
}

/**
 * Counts from `from` (default 0) to `value` when scrolled into view.
 * Renders the final number on the server, and updates text without React re-renders.
 */
export function CountUp({ value, from = 0, prefix = "", suffix = "", duration = 1.6, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(value);
  const display = useTransform(count, (latest) => `${prefix}${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(count, value, { from, duration, ease: EASE_OUT_EXPO });
    return () => controls.stop();
  }, [inView, reduceMotion, count, value, from, duration]);

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}
