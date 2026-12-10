import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { contentService } from "@/services/content.service";
import { padIndex } from "@/utils/format";

/** Four equal service cards, each linking to its section on /services. */
export function ServicesSection() {
  const services = contentService.getServices();
  const included = contentService.getIncludedInEveryBuild();

  return (
    <Section id="services" aria-labelledby="services-title">
      <SectionHeader
        id="services-title"
        eyebrow="What we build"
        title="Web, mobile, MCP and AI. One stack, one team of two."
        action={
          <ButtonLink href="/services" variant="secondary" arrow>
            All services
          </ButtonLink>
        }
      />

      <div className="border border-line bg-surface">
        <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <li key={service.id} className="bg-surface">
              <Reveal delay={i * 0.06} className="h-full">
                <Link
                  href={`/services#${service.id}`}
                  data-spotlight
                  data-sound="click"
                  data-sound-hover="tick"
                  className="spotlight group flex h-full flex-col p-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[12px] text-muted">{padIndex(i + 1)}</span>
                    <span className="grid size-11 place-items-center border border-line bg-bg text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                      <Icon name={service.icon} className="size-5" />
                    </span>
                  </div>
                  <h3 className="mt-12 text-xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{service.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                  <span className="mt-auto flex items-center gap-2 pt-10 text-[14px] font-medium text-ink">
                    Explore
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-7 py-5 text-[14px] text-muted">
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink">Included in every build:</span>{" "}
          {included.join(", ")}.
        </p>
      </div>
    </Section>
  );
}
