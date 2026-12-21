---
name: add-offering
description: Add, edit or remove a service (web, mobile, MCP, AI) or an in-house product in the site's content, so its cards, /services section, footer link, contact-form option and sitemap all update. Use when asked to add/change/remove a service or product, or to fill in product numbers and try-it links.
---

# Add or edit a service or product

Services and products are pure data. Cards, sections, footer links and contact options are generated from them, so most changes are one file.

## Service: `src/content/services.ts`

1. Add or edit an object in `services` (order = display order; AI agents and MCP stay first). The type is `Service` in `src/types/content.ts`.
2. `id` is the anchor (`/services#<id>`) and the contact preselect (`/contact?service=<id>`). Don't change it once live.
3. `offer` (name, duration, summary) shows on `/services`. Don't publish prices; they are agreed per project.
4. `icon` must be an `IconKey`. To add a lucide icon: add the key to `IconKey` and map it in `src/components/ui/icon.tsx`.
5. `page` (optional) points at a dedicated page such as `/mcp`.
6. Aim for 4 `deliverables` (renders as a 2×2 grid) and 3 `tags`. The homepage grid is laid out for four services.

## Product: `src/content/products.ts`

1. Add or edit an entry (`Product` type).
2. `status`: `live`, `beta`, or `soon` (CTA becomes "Join the waitlist"). Don't list `soon` products on the site without something to try.
3. `kind`: `product` for our own ("Try", "Request a demo"), `site` for a website we built ("Visit").
4. `shots`: real desktop (2560×1600) and mobile (780×1688) WebP screenshots in `public/work/`. `service` is the service id a request preselects.
5. `metric` is one real, measured number. Leave it unset rather than estimate.
6. `tryUrl` adds the "Try it" links (linked exactly as written, no tracking tags).

## Removing

Delete the entry, then `grep -rn "the-id" src next.config.ts`. If the URL was public, add a redirect in `next.config.ts`.

## Writing style

Numbers over adjectives. No "seamless" or "robust". Claims must be true for the business.

## Verify

`npm run check && npm run build`, then look at the homepage cards, `/services`, the footer and the contact form in the browser.
