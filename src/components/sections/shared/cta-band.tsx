import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { contentService } from "@/services/content.service";

interface CtaBandProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

/** Dark closing call-to-action with a grid and a glow that follows the cursor. */
export function CtaBand({ title, description, primaryLabel = "Book a 30-min scoping call", primaryHref }: CtaBandProps) {
  const { closingCta } = contentService.getHome();

  return (
    <section className="border-b border-line" aria-labelledby="cta-title">
      <Container className="py-6 md:py-8">
        <div
          data-spotlight
          className="spotlight relative overflow-hidden bg-[#0b0a09] px-6 py-16 text-white [--accent:#5b6dff] [--line:rgb(255_255_255/0.07)] md:px-14 md:py-24"
        >
          <div aria-hidden className="absolute inset-0 bg-grid mask-fade-b opacity-80" />
          <div
            aria-hidden
            className="absolute -top-40 -right-24 size-[28rem] rounded-full bg-[#2b44ff] opacity-30 blur-[120px]"
          />

          <div className="relative max-w-2xl">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8f9bff]">Start a project</p>
              <h2
                id="cta-title"
                className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-balance md:text-6xl md:leading-[1.05]"
              >
                {title ?? closingCta.title}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65 md:text-lg">
                {description ?? closingCta.description}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={primaryHref ?? siteConfig.bookingHref} size="lg" variant="inverse" arrow>
                {primaryLabel}
              </ButtonLink>
              <ButtonLink
                href={`mailto:${siteConfig.email}`}
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/10 [--bracket-color:#ffffff]"
              >
                {siteConfig.email}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
