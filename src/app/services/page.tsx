import { AuditBand } from "@/components/sections/services/audit-band";
import { ServiceDetail } from "@/components/sections/services/service-detail";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { buildMetadata, serializeJsonLd, servicesJsonLd } from "@/lib/seo";
import { contentService } from "@/services/content.service";

export const metadata = buildMetadata({
  title: "AI agents, MCP servers, Next.js SaaS and React Native apps",
  description:
    "Production AI agents, MCP servers, web apps, and iOS and Android apps from one codebase, for startups. Entry offers from 2 weeks.",
  path: "/services",
});

export default function ServicesPage() {
  const services = contentService.getServices();
  const included = contentService.getIncludedInEveryBuild();

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="AI agents, MCP, web and mobile. One stack."
        description={`Each has a defined entry offer to start from. Included in every build: ${included.join(", ")}.`}
        meta={
          <nav aria-label="Services on this page" className="flex flex-wrap gap-2">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="border border-line bg-surface px-3 py-1.5 font-mono text-[12px] text-ink-2 transition-colors hover:border-accent hover:text-accent"
              >
                {service.title}
              </a>
            ))}
          </nav>
        }
        actions={
          <>
            <ButtonLink href={siteConfig.bookingHref} size="lg" arrow>
              Book a 30-min scoping call
            </ButtonLink>
            <ButtonLink href="#audit" size="lg" variant="secondary">
              Start with an audit
            </ButtonLink>
          </>
        }
      />
      {services.map((service, i) => (
        <ServiceDetail key={service.id} service={service} index={i} tone={i % 2 === 1 ? "muted" : "default"} />
      ))}
      <AuditBand tone="default" />
      <CtaBand />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            servicesJsonLd(
              services.map((service) => ({
                name: service.title,
                description: service.body,
                path: `/services#${service.id}`,
              })),
            ),
          ),
        }}
      />
    </>
  );
}
