import { Reveal } from "@/components/animations/reveal";
import { ProcessTimeline } from "@/components/sections/home/process-timeline";
import { OfferCard } from "@/components/sections/services/offer-card";
import { CaseStudiesSection } from "@/components/sections/shared/case-studies-section";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { siteConfig } from "@/config/site";
import { buildMetadata, faqJsonLd, serializeJsonLd, servicesJsonLd } from "@/lib/seo";
import { contentService } from "@/services/content.service";
import { padIndex } from "@/utils/format";
import { withQuery } from "@/utils/url";

export const metadata = buildMetadata({
  title: "MCP server development for SaaS: Claude connectors and ChatGPT apps",
  description:
    "We build MCP servers and MCP Apps that make your SaaS usable inside Claude, ChatGPT and Cursor. OAuth, scoped tools, cross-client tested. 2–3 weeks.",
  path: "/mcp",
});

export default function McpPage() {
  const page = contentService.getMcpPage();
  const service = contentService.getServiceById("mcp");
  if (!service) throw new Error("The mcp service is missing from content/services.ts");
  const scopeHref = withQuery("/contact", { service: service.id });

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        meta={service.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
        title={page.title}
        description={page.description}
        actions={
          <>
            <ButtonLink href={scopeHref} size="lg" arrow>
              Scope an MCP server
            </ButtonLink>
            <ButtonLink href={siteConfig.bookingHref} size="lg" variant="secondary">
              Book a 30-min call
            </ButtonLink>
          </>
        }
        aside={<OfferCard offer={service.offer} href={scopeHref} />}
      />

      <Section aria-labelledby="mcp-what-title">
        <SectionHeader id="mcp-what-title" eyebrow="What you get" title={service.headline} description={service.body} />
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {page.points.map((point, i) => (
            <li key={point.title} className="bg-surface">
              <Reveal delay={i * 0.06} className="h-full">
                <div data-spotlight className="spotlight h-full p-7 md:p-8">
                  <span className="font-mono text-[12px] text-accent">{padIndex(i + 1)}</span>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">{point.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{point.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-labelledby="mcp-sprint-title">
        <SectionHeader
          id="mcp-sprint-title"
          eyebrow={`${service.offer.name} · ${service.offer.duration}`}
          title="From your API to a tested MCP server in three weeks."
        />
        <ProcessTimeline steps={page.steps} />
      </Section>

      <CaseStudiesSection />

      <Section aria-labelledby="mcp-faq-title">
        <SectionHeader id="mcp-faq-title" eyebrow="FAQ" title="MCP, answered plainly." />
        <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
          {page.faqs.map((faq, i) => (
            <li key={faq.question} className="bg-surface">
              <Reveal delay={i * 0.06} className="h-full p-7 md:p-8">
                <h3 className="text-lg font-semibold tracking-tight">{faq.question}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{faq.answer}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Make your product usable inside Claude and ChatGPT."
        primaryLabel="Scope an MCP server"
        primaryHref={scopeHref}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            servicesJsonLd([
              {
                name: "MCP server development",
                description: page.description,
                path: "/mcp",
              },
            ]),
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(page.faqs)) }} />
    </>
  );
}
