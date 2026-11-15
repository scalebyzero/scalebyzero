import { Hero } from "@/components/sections/home/hero";
import { ProcessSection } from "@/components/sections/home/process-section";
import { ProductsSection } from "@/components/sections/home/products-section";
import { ServicesSection } from "@/components/sections/home/services-section";
import { TechMarquee } from "@/components/sections/home/tech-marquee";
import { WhyUsSection } from "@/components/sections/home/why-us-section";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { HatchDivider } from "@/components/ui/section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <ServicesSection />
      <HatchDivider />
      <ProductsSection />
      <ProcessSection />
      <WhyUsSection />
      <CtaBand />
    </>
  );
}
