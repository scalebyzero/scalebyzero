import { CaseStudiesSection } from "@/components/sections/shared/case-studies-section";
import { FaqSection } from "@/components/sections/home/faq-section";
import { FoundersSection } from "@/components/sections/home/founders-section";
import { Hero } from "@/components/sections/home/hero";
import { ProcessSection } from "@/components/sections/home/process-section";
import { ProductsSection } from "@/components/sections/home/products-section";
import { ServicesSection } from "@/components/sections/home/services-section";
import { TechStack } from "@/components/sections/home/tech-stack";
import { WhyUsSection } from "@/components/sections/home/why-us-section";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { siteConfig } from "@/config/site";
import { buildMetadata, faqJsonLd, serializeJsonLd } from "@/lib/seo";
import { contentService } from "@/services/content.service";

export const metadata = buildMetadata({
  title: { absolute: `${siteConfig.name}: web apps, mobile apps, MCP servers and AI agents for startups` },
  path: "/",
});

export default function HomePage() {
  const faqs = contentService.getFaqs();

  return (
    <>
      <Hero />
      <FoundersSection />
      <ServicesSection />
      <TechStack />
      <ProductsSection />
      <CaseStudiesSection />
      <WhyUsSection />
      <ProcessSection />
      <FaqSection />
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(faqs)) }} />
    </>
  );
}
