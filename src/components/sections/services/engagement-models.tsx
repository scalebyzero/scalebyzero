import { Reveal } from "@/components/animations/reveal";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { contentService } from "@/services/content.service";

/** Build / Launch / Grow: the three ways to start working together. */
export function EngagementModels() {
  const models = contentService.getEngagementModels();

  return (
    <Section tone="muted" aria-labelledby="engagement-title">
      <SectionHeader
        id="engagement-title"
        eyebrow="Ways to work with us"
        title="Three ways in. One team the whole way."
        description="Every engagement starts with a 30-minute call and a fixed-fee proposal within 24 hours."
      />
      <div className="grid gap-px border border-line bg-line md:grid-cols-3">
        {models.map((model, i) => (
          <Reveal key={model.name} delay={i * 0.08} className="bg-surface">
            <div data-spotlight className="spotlight flex h-full flex-col p-7 md:p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold tracking-tight">{model.name}</h3>
                <Icon name={model.icon} className="size-5 text-accent" />
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{model.summary}</p>
              <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                {model.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] text-ink-2">
                    <span className="mt-2 size-1.5 shrink-0 bg-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-8 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                {model.timeline}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
