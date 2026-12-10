import { env } from "@/config/env";

/** Build an absolute URL on the canonical origin. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, env.siteUrl).toString();
}

/** True for http(s), mailto and tel links that should not go through next/link. */
export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

/** Append query params to a path, skipping empty values. */
export function withQuery(path: string, params: Record<string, string | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const query = search.toString();
  return query ? `${path}?${query}` : path;
}

/**
 * Tag an outbound link so the destination's analytics can attribute the visit.
 * Leaves mailto/tel and same-site links alone, and keeps any UTM already set.
 */
export function withUtm(href: string, campaign = "site"): string {
  if (!/^https?:\/\//.test(href)) return href;
  const url = new URL(href);
  if (url.origin === new URL(env.siteUrl).origin || url.searchParams.has("utm_source")) return href;
  url.searchParams.set("utm_source", "scalebyzero.com");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}
