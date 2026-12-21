import { env } from "@/config/env";

/**
 * Single source of truth for brand-level settings.
 * Change the name, contact details and feature defaults here.
 */
export const siteConfig = {
  name: "scalebyzero",
  legalName: "scalebyzero",
  tagline: "AI, MCP, web and mobile for startups",
  description:
    "Senior engineers building AI agents, MCP servers, web apps, and iOS and Android apps for startups. Flexible engagements, first build in 14 days.",
  url: env.siteUrl,
  locale: "en_US",
  email: env.contactEmail,
  /** Stated plainly in the footer and structured data. */
  location: "India",
  /**
   * Primary CTA destination. With a booking link configured, the calendar is embedded
   * on /contact (so `call_booked` can be tracked); otherwise the contact form.
   */
  bookingHref: env.bookingUrl ? "/contact#book" : "/contact",
  /** The scheduling link itself, embedded on /contact when set. */
  bookingUrl: env.bookingUrl,
  /** Only profiles that exist (set via env). Unset values render no icon. */
  social: env.social,
  /** Thin bar above the header. Set to `null` to hide it. */
  announcement: {
    label: "Now booking",
    text: "Q1 2027 build slots are open",
    href: "/contact",
  } as { label: string; text: string; href: string } | null,
  /** Used for the copyright line during server rendering. */
  copyrightYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
