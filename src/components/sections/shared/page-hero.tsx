import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/utils/cn";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Badges, tags or meta shown above the title. */
  meta?: ReactNode;
  /** Buttons under the description. */
  actions?: ReactNode;
  /** Optional visual on the right (desktop). */
  aside?: ReactNode;
  className?: string;
}

/** Header block for inner pages. Dotted backdrop, framed column, staggered entrance. */
export function PageHero({ eyebrow, title, description, meta, actions, aside, className }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line", className)}>
      <div aria-hidden className="absolute inset-0 bg-dots mask-fade-b" />
      <Container
        className={cn("relative py-16 md:py-24", aside && "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]")}
      >
        <div>
          <Reveal immediate>
            <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
            {meta && <div className="mb-6 flex flex-wrap items-center gap-3">{meta}</div>}
          </Reveal>
          <Reveal immediate delay={0.06}>
            <h1 className="max-w-3xl text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance md:text-6xl">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal immediate delay={0.12}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-2 md:text-lg">{description}</p>
            </Reveal>
          )}
          {actions && (
            <Reveal immediate delay={0.18} className="mt-9 flex flex-wrap items-center gap-4">
              {actions}
            </Reveal>
          )}
        </div>
        {aside && (
          <Reveal immediate delay={0.2} y={24}>
            {aside}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
