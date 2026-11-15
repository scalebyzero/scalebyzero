import { Marquee } from "@/components/animations/marquee";
import { Container } from "@/components/ui/container";
import { contentService } from "@/services/content.service";

/** "Stack we ship with" ticker under the hero. */
export function TechMarquee() {
  const { techStack } = contentService.getHome();

  return (
    <section aria-label="Technologies we work with" className="border-b border-line">
      <Container className="flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Stack we ship with</p>
        <Marquee duration={45} className="min-w-0 flex-1">
          {techStack.map((tech) => (
            <span key={tech} className="flex items-center gap-12 text-[15px] font-medium tracking-tight text-ink-2/80">
              {tech}
              <span className="size-1 bg-line-strong" aria-hidden />
            </span>
          ))}
        </Marquee>
      </Container>
    </section>
  );
}
