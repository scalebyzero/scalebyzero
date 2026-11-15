import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ProcessSection } from "@/components/sections/home/process-section";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { contentService } from "@/services/content.service";
import { padIndex } from "@/utils/format";
import { withQuery } from "@/utils/url";

export function generateStaticParams() {
  return contentService.getServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = contentService.getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({ title: service.title, description: service.summary, path: `/services/${service.slug}` });
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = contentService.getServiceBySlug(slug);
  if (!service) notFound();

  const others = contentService.getServices().filter((s) => s.slug !== service.slug).slice(0, 3);
  const projectHref = withQuery("/contact", { service: service.slug });

  return (
    <>
      <PageHero
        eyebrow="Service"
        meta={service.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
        title={service.title}
        description={service.description}
        actions={
          <>
            <ButtonLink href={projectHref} size="lg" arrow>
              Start a project
            </ButtonLink>
            <ButtonLink href={siteConfig.bookingHref} size="lg" variant="secondary">
              Book a call
            </ButtonLink>
          </>
        }
        aside={
          <dl className="border border-line bg-surface">
            <div className="flex items-center gap-4 border-b border-line p-6">
              <span className="grid size-11 place-items-center bg-accent text-accent-ink">
                <Icon name={service.icon} className="size-5" />
              </span>
              <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">At a glance</span>
            </div>
            {[
              { label: "Timeline", value: service.timeline },
              { label: "Engagement", value: service.engagement },
              { label: "Typical stack", value: service.stack.join(" · ") },
            ].map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-line px-6 py-4 last:border-b-0">
                <dt className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">{row.label}</dt>
                <dd className="text-right text-[15px] font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Section aria-labelledby="included-title">
        <SectionHeader id="included-title" eyebrow="What's included" title="Everything you need to go live." />
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {service.deliverables.map((item, i) => (
            <li key={item} className="bg-surface">
              <Reveal delay={i * 0.06} className="h-full">
                <div data-spotlight className="spotlight flex h-full flex-col gap-10 p-7 md:p-8">
                  <span className="font-mono text-[12px] text-accent">{padIndex(i + 1)}</span>
                  <p className="text-xl font-semibold tracking-tight">{item}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <ProcessSection />

      <Section tone="muted" aria-labelledby="more-title" containerClassName="py-16 md:py-20">
        <SectionHeader id="more-title" eyebrow="Pairs well with" title="More from the studio" className="mb-10 md:mb-10" />
        <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
          {others.map((other) => (
            <li key={other.slug} className="bg-surface">
              <Link
                href={`/services/${other.slug}`}
                data-sound="click"
                data-sound-hover="tick"
                className="group flex h-full items-start gap-4 p-6 transition-colors hover:bg-surface-2"
              >
                <Icon name={other.icon} className="mt-0.5 size-5 shrink-0 text-accent" />
                <span className="flex-1">
                  <span className="flex items-center justify-between font-semibold">
                    {other.title}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-muted">{other.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title={`Let's scope your ${service.title.toLowerCase()} project.`}
        primaryLabel="Start a project"
        primaryHref={projectHref}
      />
    </>
  );
}
