"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { EASE_OUT_EXPO } from "@/utils/motion";

interface WordRotatorProps {
  words: string[];
  /** ms each word stays on screen. */
  interval?: number;
  className?: string;
}

/** Cycles through words with a blur-slide. Screen readers hear the full list once. */
export function WordRotator({ words, interval = 2400, className }: WordRotatorProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [reduceMotion, words.length, interval]);

  const word = words[index] ?? "";

  return (
    <span className={cn("relative inline-flex overflow-hidden pb-[0.12em] align-bottom", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          aria-hidden
          className="inline-block whitespace-nowrap"
          initial={{ y: "80%", opacity: 0, filter: "blur(10px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-80%", opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
