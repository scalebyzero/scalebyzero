import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { contentService } from "@/services/content.service";
import { padIndex } from "@/utils/format";

/** Every service as a row: number, pitch, and what's included. */
export function ServiceList() {
  const services = contentService.getServices();

  return (
    <Section aria-label="All services" containerClassName="py-16 md:py-20">
      <ul className="border border-line bg-surface">
        {services.map((service, i) => (
          <li key={service.slug} className="border-b border-line last:border-b-0">
            <Reveal delay={0.04}>
              <Link
                href={`/services/${service.slug}`}
                data-spotlight
                data-sound="click"
                data-sound-hover="tick"
                className="spotlight group grid gap-6 p-7 md:grid-cols-[64px_1fr_1fr] md:gap-10 md:p-10"
              >
                <span className="font-mono text-[12px] text-muted">{padIndex(i + 1)}</span>

                <div>
                  <span className="grid size-11 place-items-center border border-line bg-bg transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                  <h2 className="mt-6 flex items-center gap-3 text-2xl font-semibold tracking-tight md:text-3xl">
                    {service.title}
                    <ArrowRight
                      aria-hidden
                      className="size-5 -translate-x-2 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </h2>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{service.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>

                <div className="md:pt-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Includes</p>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] text-ink-2">
                        <span className="mt-2 size-1.5 shrink-0 bg-accent" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-mono text-[12px] text-muted">
                    {service.timeline} · {service.engagement}
                  </p>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
