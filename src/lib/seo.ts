import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/utils/url";

interface PageMetadataInput {
  /** A string uses the "%s · scalebyzero" template; `{ absolute }` bypasses it. */
  title?: string | { absolute: string };
  description?: string;
  path?: string;
  noIndex?: boolean;
}

/** Consistent per-page metadata: canonical URL, Open Graph and Twitter cards. */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  noIndex = false,
}: PageMetadataInput = {}): Metadata {
  const url = absoluteUrl(path);
  const socialTitle =
    typeof title === "object"
      ? title.absolute
      : title
        ? `${title} · ${siteConfig.name}`
        : `${siteConfig.name}: ${siteConfig.tagline}`;

  // A page-level `openGraph` replaces the root one, including the file-based image,
  // so every page has to name the card explicitly.
  const image = { url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: socialTitle };

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}

const address = { "@type": "PostalAddress", addressCountry: "IN" } as const;

/** Organization structured data, rendered on every page by the root layout. */
export function organizationJsonLd() {
  const sameAs = Object.values(siteConfig.social).filter((url): url is string => Boolean(url));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    email: siteConfig.email,
    description: siteConfig.description,
    address,
    ...(sameAs.length > 0 && { sameAs }),
  };
}

interface ServiceLd {
  name: string;
  description: string;
  path: string;
}

/** Service structured data. Pass every service the page describes. */
export function servicesJsonLd(services: ServiceLd[]) {
  const items = services.map((service) => ({
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: absoluteUrl(service.path),
    areaServed: "Worldwide",
    provider: { "@id": `${siteConfig.url}/#organization` },
  }));

  return { "@context": "https://schema.org", "@graph": items };
}

/** FAQPage structured data. Pass the same questions the page renders. */
export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Serialise JSON-LD safely for an inline <script>. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
