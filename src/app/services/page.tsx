import { EngagementModels } from "@/components/sections/services/engagement-models";
import { ServiceList } from "@/components/sections/services/service-list";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description: "Web apps, mobile apps, AI solutions, product design, integrations and automation. One senior team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything it takes to ship software people use."
        description="Design, engineering and AI under one roof. Hire us for one piece, or for the whole product."
        actions={
          <>
            <ButtonLink href={siteConfig.bookingHref} size="lg" arrow>
              Book a 30-min call
            </ButtonLink>
            <ButtonLink href="/#process" size="lg" variant="secondary">
              How we work
            </ButtonLink>
          </>
        }
      />
      <ServiceList />
      <EngagementModels />
      <CtaBand />
    </>
  );
}
