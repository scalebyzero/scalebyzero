import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/** Mono chip rendered as `{label}`, the code-flavoured tag used across the site. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-line bg-surface px-2 py-0.5 font-mono text-[12px] text-accent",
        className,
      )}
    >
      {"{"}
      {children}
      {"}"}
    </span>
  );
}
