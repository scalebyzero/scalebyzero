import { Reveal } from "@/components/animations/reveal";
import { Section } from "@/components/ui/section";
import { contentService } from "@/services/content.service";
import { withQuery } from "@/utils/url";
import { OfferCard } from "./offer-card";

/** "Not sure which you need?": the one-week audit as the low-risk first step. Anchored at #audit. */
export function AuditBand({ tone = "muted" }: { tone?: "default" | "muted" }) {
  const audit = contentService.getAuditOffer();

  return (
    <Section id={audit.id} tone={tone} aria-labelledby="audit-title" className="scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <Reveal>
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-accent">Start here</p>
          <h2 id="audit-title" className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-[2.6rem]">
            {audit.title}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-2 md:text-lg">{audit.body}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <OfferCard offer={audit} label="1-week audit" href={withQuery("/contact", { service: audit.id })} cta="Book the audit" />
        </Reveal>
      </div>
    </Section>
  );
}
