"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/utils/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Distance travelled upwards, in px. */
  y?: number;
  /** Animate on mount instead of when scrolled into view (above-the-fold content). */
  immediate?: boolean;
}

/** Fade + rise + de-blur. The default entrance for content blocks. */
export function Reveal({ children, className, delay = 0, y = 18, immediate = false }: RevealProps) {
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      {...(immediate
        ? { animate: shown }
        : { whileInView: shown, viewport: { once: true, margin: "0px 0px -12% 0px" } })}
      transition={{ duration: 0.8, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
