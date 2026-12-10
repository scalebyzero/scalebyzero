import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import type { Service } from "@/types/content";
import { padIndex } from "@/utils/format";
import { withQuery } from "@/utils/url";
import { OfferCard } from "./offer-card";

/** One service as an anchored section: headline, pitch, what's included and the entry offer. */
export function ServiceDetail({
  service,
  index,
  showPageLink = true,
  tone,
}: {
  service: Service;
  index: number;
  /** Link to the service's dedicated page (e.g. /mcp) when it has one. */
  showPageLink?: boolean;
  tone?: "default" | "muted";
}) {
  const titleId = `${service.id}-title`;

  return (
    <Section id={service.id} tone={tone} aria-labelledby={titleId} className="scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="grid size-11 place-items-center bg-accent text-accent-ink">
              <Icon name={service.icon} className="size-5" />
            </span>
            <Eyebrow>
              {`${padIndex(index + 1)} · ${service.title}`}
            </Eyebrow>
          </div>
          <h2
            id={titleId}
            className="mt-6 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance md:text-[2.6rem]"
          >
            {service.headline}
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-2 md:text-lg">{service.body}</p>

          <ul className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-3 bg-surface p-5 text-[15px] text-ink-2">
                <span className="mt-2 size-1.5 shrink-0 bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          {showPageLink && service.page && (
            <Link
              href={service.page}
              data-sound="click"
              data-sound-hover="tick"
              className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-accent"
            >
              More on {service.title}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          )}
        </Reveal>

        <Reveal delay={0.1} className="lg:pt-16">
          <OfferCard offer={service.offer} href={withQuery("/contact", { service: service.id })} />
        </Reveal>
      </div>
    </Section>
  );
}
