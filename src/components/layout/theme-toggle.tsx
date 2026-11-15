"use client";

import { Moon, Sun } from "lucide-react";
import type { MouseEvent } from "react";
import { useSound } from "@/hooks/use-sound";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/utils/cn";
import { prefersReducedMotion } from "@/utils/motion";
import type { Theme } from "@/utils/theme";

/** Light/dark switch with a circular reveal from the click point (View Transitions API). */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const { play } = useSound();
  const next: Theme = theme === "dark" ? "light" : "dark";

  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    play(next === "dark" ? "toggleOff" : "toggleOn");

    if (!document.startViewTransition || prefersReducedMotion()) {
      setTheme(next);
      return;
    }

    const x = event.clientX || window.innerWidth / 2;
    const y = event.clientY || 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(() => setTheme(next));

    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={onClick}
      data-sound-hover="tick"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn("grid place-items-center text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink", className)}
    >
      {theme === "dark" ? <Sun className="size-4" strokeWidth={1.5} /> : <Moon className="size-4" strokeWidth={1.5} />}
    </button>
  );
}
