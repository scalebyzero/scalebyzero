import { Container } from "@/components/ui/container";
import { contentService } from "@/services/content.service";

/** "Stack we ship with": one column per layer, static. */
export function TechStack() {
  const { techStack } = contentService.getHome();

  return (
    <section aria-labelledby="stack-heading" className="border-b border-line">
      <Container className="py-12 md:py-16">
        <h2 id="stack-heading" className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Stack we ship with
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {techStack.map((group) => (
            <li key={group.label} className="border-t border-line pt-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{group.label}</h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((tech) => (
                  <li key={tech} className="text-[15px] font-medium tracking-tight text-ink-2">
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
