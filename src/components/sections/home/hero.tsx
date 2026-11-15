import { ParticleField } from "@/components/animations/particle-field";
import { Reveal } from "@/components/animations/reveal";
import { TypedTerminal } from "@/components/animations/typed-terminal";
import { WordRotator } from "@/components/animations/word-rotator";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";
import { contentService } from "@/services/content.service";

export function Hero() {
  const { hero, heroTerminal, zeroPromises } = contentService.getHome();

  return (
    <section className="relative overflow-hidden border-b border-line" aria-labelledby="hero-title">
      <div className="absolute inset-0 mask-fade-b">
        <ParticleField />
      </div>

      <Container className="relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <Reveal immediate>
            <Eyebrow className="mb-6">{hero.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal immediate delay={0.08}>
            <h1
              id="hero-title"
              className="text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.4rem]"
            >
              {hero.titleLead} <WordRotator words={hero.rotatingWords} className="text-accent" />
              <br />
              {hero.titleTail}
            </h1>
          </Reveal>

          <Reveal immediate delay={0.16}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-2 md:text-lg">{hero.description}</p>
          </Reveal>

          <Reveal immediate delay={0.24} className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href={siteConfig.bookingHref} size="lg" arrow>
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} size="lg" variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </Reveal>

          <Reveal immediate delay={0.32}>
            <ul aria-label="Our promise" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12px] text-muted">
              {zeroPromises.map((promise) => (
                <li key={promise.label}>
                  <span className="font-semibold text-accent">0</span> {promise.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal immediate delay={0.3} y={28}>
          <TypedTerminal title={heroTerminal.title} lines={heroTerminal.lines} className="animate-float" />
        </Reveal>
      </Container>
    </section>
  );
}
