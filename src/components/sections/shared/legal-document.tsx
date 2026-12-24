import { Section } from "@/components/ui/section";
import type { LegalDocument } from "@/types/content";
import { padIndex } from "@/utils/format";

/** Body of a legal page: a sticky table of contents (desktop) and numbered sections. */
export function LegalDocumentBody({ doc }: { doc: LegalDocument }) {
  return (
    <Section aria-label={doc.eyebrow}>
      <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-line">
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l border-transparent pl-4 text-[14px] leading-snug text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-2xl">
          {doc.sections.map((section, i) => (
            <div
              key={section.id}
              id={section.id}
              className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0 last:pb-0"
            >
              <p className="font-mono text-[12px] text-accent">{padIndex(i + 1)}</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-2">
                {section.body.map((block, j) =>
                  Array.isArray(block) ? (
                    <ul key={j} className="list-disc space-y-2 pl-5 marker:text-muted">
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={j}>{block}</p>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
