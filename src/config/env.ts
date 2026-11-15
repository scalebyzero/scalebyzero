/**
 * Typed access to environment variables.
 *
 * Only `NEXT_PUBLIC_*` variables are used because the site has no backend:
 * everything is statically rendered and runs in the browser. Each variable
 * must be referenced literally (`process.env.NEXT_PUBLIC_X`) so Next.js can
 * inline it at build time. See `.env.example` for descriptions.
 */

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export const env = {
  /** Canonical origin used for metadata, sitemap and OG URLs. */
  siteUrl: clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
  /** Optional form endpoint (Formspree, Basin, a webhook, or your future API). */
  contactEndpoint: clean(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT),
  /** Public inbox shown on the site and used as the mailto fallback. */
  contactEmail: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "hello@example.com",
  /** Optional scheduling link (Cal.com, Calendly...). Falls back to /contact. */
  bookingUrl: clean(process.env.NEXT_PUBLIC_BOOKING_URL),
  isProduction: process.env.NODE_ENV === "production",
} as const;
