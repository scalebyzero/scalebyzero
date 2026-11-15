import { Check } from "lucide-react";
import { CountUp } from "@/components/animations/count-up";
import { Reveal } from "@/components/animations/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { contentService } from "@/services/content.service";

/** Commitments as counting stats, followed by the principles behind them. */
export function WhyUsSection() {
  const { stats, principles } = contentService.getHome();

  return (
    <Section id="why-us" tone="muted" aria-labelledby="why-us-title">
      <SectionHeader
        id="why-us-title"
        eyebrow="Why teams pick us"
        title="Senior people, fixed fees, and a release every sprint."
      />

      {/* gap-px over a line-coloured background draws the 1px grid rules. */}
      <div className="grid gap-px border border-line bg-line">
        <dl className="grid grid-cols-2 gap-px lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="bg-surface p-6 md:p-8">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <Reveal delay={i * 0.06}>
                  <CountUp
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    className="block text-4xl font-semibold tracking-[-0.03em] md:text-5xl"
                  />
                  <span className="mt-2 block text-[14px] text-muted" aria-hidden>
                    {stat.label}
                  </span>
                </Reveal>
              </dd>
            </div>
          ))}
        </dl>

        <ul className="grid gap-px md:grid-cols-2">
          {principles.map((principle, i) => (
            <li key={principle.title} className="flex gap-4 bg-surface p-6 md:p-8">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center bg-accent-soft text-accent">
                <Check className="size-3.5" strokeWidth={2.5} aria-hidden />
              </span>
              <Reveal delay={i * 0.05}>
                <h3 className="text-[17px] font-semibold tracking-tight">{principle.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{principle.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
