import { Reveal } from "@/components/animations/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { contentService } from "@/services/content.service";

/** Client work as problem / solution rows. Renders nothing when there is none. */
export function CaseStudiesSection() {
  const caseStudies = contentService.getCaseStudies();
  if (caseStudies.length === 0) return null;

  return (
    <Section id="work" tone="muted" aria-labelledby="work-title">
      <SectionHeader id="work-title" eyebrow="Selected work" title="What we've built for others." />
      <ul className="grid gap-px border border-line bg-line">
        {caseStudies.map((study) => (
          <li key={study.id} className="bg-surface">
            <Reveal>
              <article className="grid gap-8 p-7 md:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{study.title}</h3>
                  {study.note && (
                    <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">{study.note}</p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
                <dl className="space-y-6">
                  {[
                    { label: "Problem", text: study.problem },
                    { label: "What we built", text: study.solution },
                    { label: "Result", text: study.result },
                  ].map(
                    (row) =>
                      row.text && (
                        <div key={row.label}>
                          <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{row.label}</dt>
                          <dd className="mt-2 text-[15px] leading-relaxed text-ink-2">{row.text}</dd>
                        </div>
                      ),
                  )}
                </dl>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
