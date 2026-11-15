import { CountUp } from "@/components/animations/count-up";
import { Reveal } from "@/components/animations/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { contentService } from "@/services/content.service";

/**
 * The brand promise ("scalebyzero") as three numbers that count down to 0,
 * followed by the delivery commitments as counting stats.
 */
export function WhyUsSection() {
  const { zeroPromises, stats } = contentService.getHome();

  return (
    <Section id="why-us" tone="muted" aria-labelledby="why-us-title">
      <SectionHeader id="why-us-title" eyebrow="The zero promise" title={`${siteConfig.name}.`} />

      {/* gap-px over a line-coloured background draws the 1px grid rules. */}
      <div className="grid gap-px border border-line bg-line">
        <ul className="grid gap-px md:grid-cols-3">
          {zeroPromises.map((promise, i) => (
            <li key={promise.label} data-spotlight className="spotlight bg-surface p-7 md:p-10">
              <Reveal delay={i * 0.08}>
                <p className="flex items-baseline gap-3">
                  <CountUp
                    value={0}
                    from={promise.from}
                    duration={1.8}
                    className="text-7xl font-semibold tracking-[-0.04em] text-accent tabular-nums md:text-8xl"
                  />
                  <span className="text-xl font-semibold tracking-tight">{promise.label}</span>
                </p>
                <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-muted">{promise.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>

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
                    className="block text-3xl font-semibold tracking-[-0.03em] md:text-4xl"
                  />
                  <span className="mt-2 block text-[14px] text-muted" aria-hidden>
                    {stat.label}
                  </span>
                </Reveal>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
