import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { contentService } from "@/services/content.service";
import { padIndex } from "@/utils/format";

/** Three featured services as large cells, supporting services as a compact row. */
export function ServicesSection() {
  const featured = contentService.getFeaturedServices();
  const supporting = contentService.getSupportingServices();

  return (
    <Section id="services" aria-labelledby="services-title">
      <SectionHeader
        id="services-title"
        eyebrow="What we build"
        title="Web, mobile and AI. Built by one senior team."
        description="Pick one, or let us take the whole product from first sketch to scale."
        action={
          <ButtonLink href="/services" variant="secondary" arrow>
            All services
          </ButtonLink>
        }
      />

      <div className="border border-line bg-surface">
        <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {featured.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08}>
              <Link
                href={`/services/${service.slug}`}
                data-spotlight
                data-sound="click"
                data-sound-hover="tick"
                className="spotlight group flex h-full flex-col p-7 md:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[12px] text-muted">{padIndex(i + 1)}</span>
                  <span className="grid size-11 place-items-center border border-line bg-bg text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                </div>
                <h3 className="mt-14 text-2xl font-semibold tracking-tight">{service.title}</h3>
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
          ))}
        </div>

        <div className="grid divide-y divide-line border-t border-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {supporting.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              data-sound="click"
              data-sound-hover="tick"
              className="group flex items-start gap-4 bg-bg/40 p-6 transition-colors hover:bg-surface-2"
            >
              <Icon name={service.icon} className="mt-0.5 size-5 shrink-0 text-accent" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2 text-[15px] font-semibold">
                  {service.title}
                  <ArrowUpRight
                    className="size-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                </span>
                <span className="mt-1 block text-[14px] leading-relaxed text-muted">{service.summary}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
