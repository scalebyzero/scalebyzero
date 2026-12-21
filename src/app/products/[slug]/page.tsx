import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/reveal";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tag } from "@/components/ui/tag";
import { ProductShot } from "@/components/visuals/product-shot";
import { buildMetadata } from "@/lib/seo";
import { contentService } from "@/services/content.service";
import { padIndex } from "@/utils/format";
import { withQuery } from "@/utils/url";

export function generateStaticParams() {
  return contentService.getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(props: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = contentService.getProductBySlug(slug);
  if (!product) return {};
  return buildMetadata({ title: `${product.name}: ${product.category}`, description: product.tagline, path: `/products/${product.slug}` });
}

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = contentService.getProductBySlug(slug);
  if (!product) notFound();

  const demoHref = withQuery("/contact", { product: product.slug });
  const isSite = product.kind === "site";

  return (
    <>
      <PageHero
        eyebrow={product.category}
        meta={
          <>
            {product.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
            <StatusBadge status={product.status} />
          </>
        }
        title={product.name}
        description={product.tagline}
        actions={
          <>
            <ButtonLink href={demoHref} size="lg" arrow>
              {isSite ? "Get a website like this" : product.status === "soon" ? "Join the waitlist" : "Request a demo"}
            </ButtonLink>
            {product.tryUrl && (
              <ButtonLink href={product.tryUrl} size="lg" variant="secondary" arrow>
                {isSite ? "Visit the site" : `Try ${product.name}`}
              </ButtonLink>
            )}
          </>
        }
        aside={
          <ProductShot
            product={product}
            sizes="(min-width: 1024px) 430px, 80vw"
            eager
            className="group/card border border-line"
          />
        }
      />

      <Section aria-labelledby="features-title">
        <SectionHeader id="features-title" eyebrow="Features" title={product.description} />
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {product.features.map((feature, i) => (
            <li key={feature.title} className="bg-surface">
              <Reveal delay={i * 0.06} className="h-full">
                <div data-spotlight className="spotlight h-full p-7 md:p-8">
                  <span className="font-mono text-[12px] text-accent">{padIndex(i + 1)}</span>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">{feature.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{feature.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-label="Availability" containerClassName="py-14 md:py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Available on</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.platforms.map((platform) => (
                <li key={platform} className="border border-line bg-surface px-3 py-1.5 text-[14px] font-medium">
                  {platform}
                </li>
              ))}
            </ul>
          </div>
          {product.metric && (
            <div className="md:text-right">
              <p className="text-5xl font-semibold tracking-tight text-accent">{product.metric.value}</p>
              <p className="mt-1 text-[14px] text-muted">{product.metric.label}</p>
            </div>
          )}
        </div>
      </Section>

      <CtaBand
        title={`Want something like ${product.name}, built around your business?`}
        primaryLabel="Talk to the team"
        primaryHref={demoHref}
      />
    </>
  );
}
