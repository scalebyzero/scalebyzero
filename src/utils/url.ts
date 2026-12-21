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
