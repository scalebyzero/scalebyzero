import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Container } from "./container";
import { Eyebrow } from "./eyebrow";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  /** `muted` gives the band a faint surface tint. */
  tone?: "default" | "muted";
  "aria-labelledby"?: string;
  "aria-label"?: string;
}

/**
 * Full-bleed band with a bottom rule and a framed inner container.
 * Stack sections directly: the borders line up into the page grid.
 */
export function Section({
  id,
  children,
  className,
  containerClassName,
  tone = "default",
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative border-b border-line", tone === "muted" && "bg-surface-2/50", className)}
      {...rest}
    >
      <Container className={cn("py-20 md:py-28", containerClassName)}>{children}</Container>
    </section>
  );
}

interface SectionHeaderProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/** Eyebrow + title + description, with an optional action aligned right on desktop. */
export function SectionHeader({ id, eyebrow, title, description, action, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
        <h2 id={id} className="text-3xl font-semibold tracking-[-0.025em] text-balance md:text-[2.6rem] md:leading-[1.1]">
          {title}
        </h2>
        {description && <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Hatched spacer band between sections. */
export function HatchDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("border-b border-line", className)}>
      <Container className="h-12 bg-hatch md:h-16" />
    </div>
  );
}
