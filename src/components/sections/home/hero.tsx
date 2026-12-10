import { ParticleField } from "@/components/animations/particle-field";
import { Reveal } from "@/components/animations/reveal";
import { TypedTerminal } from "@/components/animations/typed-terminal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";
import { contentService } from "@/services/content.service";

/** Static headline: the buyer and the promise, stated once. */
export function Hero() {
  const { hero, heroTerminal } = contentService.getHome();

  return (
    <section className="relative overflow-hidden border-b border-line" aria-labelledby="hero-title">
      <div className="absolute inset-0 mask-fade-b">
        <ParticleField />
      </div>

      <Container className="relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div>
          <Reveal immediate>
            <Eyebrow className="mb-6">{hero.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal immediate delay={0.08}>
            <h1
              id="hero-title"
              className="text-[2.3rem] leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.15rem]"
            >
              {hero.title} <span className="text-accent">{hero.titleAccent}</span>
            </h1>
          </Reveal>

          <Reveal immediate delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-2 md:text-lg">{hero.description}</p>
          </Reveal>

          <Reveal immediate delay={0.24} className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href={siteConfig.bookingHref} size="lg" arrow>
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} size="lg" variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal immediate delay={0.3} y={28}>
          <TypedTerminal title={heroTerminal.title} lines={heroTerminal.lines} className="animate-float" />
        </Reveal>
      </Container>
    </section>
  );
}
