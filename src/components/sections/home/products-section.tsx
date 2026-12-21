import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tag } from "@/components/ui/tag";
import { ProductShot } from "@/components/visuals/product-shot";
import { contentService } from "@/services/content.service";

/** Cards side by side: a preview, what it is, one real number, and a way to try or visit it. */
export function ProductsSection() {
  const products = contentService.getProducts();

  return (
    <Section id="products" aria-labelledby="products-title">
      <SectionHeader
        id="products-title"
        eyebrow="Proof we ship"
        title="Products and websites we've built, live today."
      />

      <ul className="grid gap-px border border-line bg-line lg:grid-cols-3">
        {products.map((product, i) => (
          <li key={product.slug} className="bg-surface">
            <Reveal delay={i * 0.06} className="h-full">
              <article data-spotlight className="spotlight group/card flex h-full flex-col">
                <ProductShot
                  product={product}
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="border-b border-line"
                />
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    {product.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                    <StatusBadge status={product.status} />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">{product.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{product.tagline}</p>

                  {product.metric && (
                    <p className="mt-8 border-t border-line pt-6">
                      <span className="block text-4xl font-semibold tracking-tight text-accent">
                        {product.metric.value}
                      </span>
                      <span className="mt-1 block text-[14px] text-muted">{product.metric.label}</span>
                    </p>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8 text-[14px] font-medium">
                    {product.tryUrl && (
                      <a
                        href={product.tryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-1.5 text-accent"
                      >
                        {product.kind === "site" ? "Visit" : "Try"} {product.name}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    )}
                    <Link
                      href={`/products/${product.slug}`}
                      className="group flex items-center gap-1.5 text-ink"
                    >
                      More on {product.name}
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
