import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { CaseStudiesSection } from "@/components/sections/shared/case-studies-section";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tag } from "@/components/ui/tag";
import { ProductMock } from "@/components/visuals/product-mock";
import { buildMetadata } from "@/lib/seo";
import { contentService } from "@/services/content.service";
import { cn } from "@/utils/cn";

export const metadata = buildMetadata({
  title: "Products",
  description: "Relay, an AI support agent, HOF, a pickup football app, and Fieldkit, an offline-first field-team app. Software we build and run ourselves.",
  path: "/products",
});

export default function ProductsPage() {
  const products = contentService.getProducts();

  return (
    <>
      <PageHero
        eyebrow="Our products"
        title="Software we build, run and use ourselves."
        description="Every product here started as a problem we kept seeing in client work. Use them as-is, or let us build your version."
      />

      <Section aria-label="Product showcase" containerClassName="py-16 md:py-20">
        <ul className="flex flex-col gap-6">
          {products.map((product, i) => (
            <li key={product.slug}>
              <Reveal>
                <article className="grid border border-line bg-surface lg:grid-cols-2">
                  <ProductMock
                    visual={product.visual}
                    className={cn(
                      "flex min-h-72 items-center justify-center border-0 border-b border-line lg:border-b-0",
                      i % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r",
                    )}
                  />
                  <div className="flex flex-col p-7 md:p-10">
                    <div className="flex flex-wrap items-center gap-3">
                      {product.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                      <StatusBadge status={product.status} />
                    </div>
                    <h2 className="mt-6 text-3xl font-semibold tracking-tight">{product.name}</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{product.tagline}</p>
                    <ul className="mt-6 space-y-2.5">
                      {product.features.slice(0, 3).map((feature) => (
                        <li key={feature.title} className="flex items-center gap-3 text-[15px] text-ink-2">
                          <Check className="size-4 shrink-0 text-accent" aria-hidden />
                          {feature.title}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/products/${product.slug}`}
                      data-sound="click"
                      data-sound-hover="tick"
                      className="group mt-auto flex items-center gap-2 pt-10 text-[15px] font-medium"
                    >
                      View {product.name}
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <CaseStudiesSection />

      <CtaBand title="Want a product like these, built for you?" />
    </>
  );
}
