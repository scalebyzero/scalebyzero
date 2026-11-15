import { ScrambleText } from "@/components/animations/scramble-text";
import { cn } from "@/utils/cn";

interface EyebrowProps {
  children: string;
  className?: string;
  /** Decode the text with a scramble effect when it scrolls into view. */
  animate?: boolean;
  tone?: "accent" | "muted";
}

/** Small mono, uppercase label that sits above headings. */
export function Eyebrow({ children, className, animate = true, tone = "accent" }: EyebrowProps) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] font-medium uppercase tracking-[0.18em]",
        tone === "accent" ? "text-accent" : "text-muted",
        className,
      )}
    >
      {animate ? <ScrambleText text={children} /> : children}
    </p>
  );
}
