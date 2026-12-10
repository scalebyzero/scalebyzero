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
  /**
   * Canonical origin used for metadata, sitemap and OG URLs.
   * Defaults to the public site so a build without env vars can never emit localhost.
   */
  siteUrl: clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://scalebyzero.com",
  /** Optional form endpoint (Formspree, Basin, or a webhook that relays to Slack/Telegram). */
  contactEndpoint: clean(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT),
  /** Public inbox shown on the site and used as the mailto fallback. */
  contactEmail: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "hello@scalebyzero.com",
  /** Optional scheduling link (Cal.com, Calendly...). Embedded on /contact; falls back to /contact. */
  bookingUrl: clean(process.env.NEXT_PUBLIC_BOOKING_URL),
  /** Set only once the profile exists. Unset hides the icon. */
  social: {
    x: clean(process.env.NEXT_PUBLIC_SOCIAL_X),
    linkedin: clean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    github: clean(process.env.NEXT_PUBLIC_SOCIAL_GITHUB),
  },
  /** Plausible site domain, e.g. scalebyzero.com. Unset skips the script. */
  plausibleDomain: clean(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN),
  /** Google Search Console HTML-tag verification token. */
  googleSiteVerification: clean(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  isProduction: process.env.NODE_ENV === "production",
} as const;
