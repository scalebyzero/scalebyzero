import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tag } from "@/components/ui/tag";
import { contentService } from "@/services/content.service";

/** Our own products as rows: story on the left, a big highlight on the right. */
export function ProductsSection() {
  const products = contentService.getProducts();

  return (
    <Section id="products" tone="muted" aria-labelledby="products-title">
      <SectionHeader
        id="products-title"
        eyebrow="Our products"
        title="We don't just build for clients. We ship our own."
        description="Products we design, run and improve every week. The same playbook goes into your build."
        action={
          <ButtonLink href="/products" variant="secondary" arrow>
            Explore products
          </ButtonLink>
        }
      />

      <ul className="border border-line bg-surface">
        {products.map((product, i) => (
          <li key={product.slug} className="border-b border-line last:border-b-0">
            <Reveal delay={i * 0.06}>
              <Link
                href={`/products/${product.slug}`}
                data-spotlight
                data-sound="click"
                data-sound-hover="tick"
                className="spotlight group grid md:grid-cols-[1fr_280px]"
              >
                <div className="p-7 md:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <Tag>{product.tag}</Tag>
                    <StatusBadge status={product.status} />
                  </div>
                  <h3 className="mt-5 flex items-center gap-3 text-2xl font-semibold tracking-tight">
                    {product.name}
                    <ArrowRight
                      aria-hidden
                      className="size-5 -translate-x-2 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{product.tagline}</p>
                </div>

                <div className="flex flex-col justify-center border-t border-line p-7 md:items-end md:border-t-0 md:border-l md:p-8 md:text-right">
                  <span className="text-4xl font-semibold tracking-tight text-ink/80 transition-colors duration-300 group-hover:text-accent">
                    {product.highlight.value}
                  </span>
                  <span className="mt-1 text-[13px] text-muted">{product.highlight.label}</span>
                  <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    {product.platforms.join(" · ")}
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
