import { env } from "@/config/env";

/**
 * Single source of truth for brand-level settings.
 * Change the name, contact details and feature defaults here.
 */
export const siteConfig = {
  name: "scalebyzero",
  legalName: "scalebyzero",
  tagline: "Software studio for web, mobile & AI",
  /** Brand promise. Shown in the footer and social card; the hero and why-us use `zeroPromises`. */
  motto: "Zero middlemen. Zero surprise invoices. Zero wasted sprints.",
  description:
    "We design, build and grow web apps, mobile apps and AI solutions. One senior team, from first sketch to production.",
  url: env.siteUrl,
  locale: "en_US",
  email: env.contactEmail,
  /** Primary CTA destination. External booking link if configured, else the contact page. */
  bookingHref: env.bookingUrl ?? "/contact",
  social: {
    x: "https://x.com/",
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },
  /** Thin bar above the header. Set to `null` to hide it. */
  announcement: {
    label: "Now booking",
    text: "Q1 2027 build slots are open",
    href: "/contact",
  } as { label: string; text: string; href: string } | null,
  theme: {
    /** Theme used on first visit, before the visitor picks one. */
    default: "light" as "light" | "dark" | "system",
  },
  sound: {
    /** Whether UI sounds are on for first-time visitors. Browsers still require a click first. */
    defaultEnabled: true,
    /** Master volume, 0–1. */
    volume: 0.4,
  },
  /** Used for the copyright line during server rendering. */
  copyrightYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
