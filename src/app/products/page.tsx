import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { CaseStudiesSection } from "@/components/sections/shared/case-studies-section";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tag } from "@/components/ui/tag";
import { ProductShot } from "@/components/visuals/product-shot";
import { buildMetadata } from "@/lib/seo";
import { contentService } from "@/services/content.service";
import { cn } from "@/utils/cn";

export const metadata = buildMetadata({
  title: "Products",
  description: `AI, products and websites we've built: an MCP server for climate risk data, ${contentService
    .getProducts()
    .map((product) => product.name)
    .join(", ")}.`,
  path: "/products",
});

export default function ProductsPage() {
  const products = contentService.getProducts();

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="AI, products and websites we've built."
        description="An MCP server that lets AI assistants answer climate questions, plus live products and websites you can open and judge for yourself."
      />

      <CaseStudiesSection />

      <Section aria-label="Product showcase" containerClassName="py-16 md:py-20">
        <ul className="flex flex-col gap-6">
          {products.map((product, i) => (
            <li key={product.slug}>
              <Reveal>
                <article className="group/card grid border border-line bg-surface lg:grid-cols-2">
                  <ProductShot
                    product={product}
                    sizes="(min-width: 1024px) 480px, 80vw"
                    className={cn(
                      "border-b border-line lg:border-b-0",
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

      <CtaBand title="Want something like these, built for you?" />
    </>
  );
}
