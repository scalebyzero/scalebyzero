---
name: add-offering
description: Add, edit or remove a service (web apps, mobile, AI, etc.) or an in-house product in the site's content, so its cards, detail page, footer link, contact-form preselect and sitemap all update. Use when asked to add/change/remove a service or product, or to replace the placeholder products.
---

# Add or edit a service or product

Services and products are pure data. Routes, cards, footer links and the sitemap are generated from them, so most changes are one file.

## Service: `src/content/services.ts`

1. Add an object to `services` (order = display order). Fields are documented in `docs/content-guide.md`; the type is `Service` in `src/types/content.ts`.
2. `slug` becomes `/services/<slug>`. Lowercase-kebab; don't change it once live (it breaks links).
3. `featured: true` puts it in the homepage's large cards. Keep **exactly three** featured; the rest show in the compact row.
4. `icon` must be an `IconKey`. To use a new lucide icon: add the key to `IconKey` in `src/types/content.ts` and map it in `src/components/ui/icon.tsx`.
5. Map the slug to a contact interest in `interestFromQuery` (`src/content/contact.ts`) so "Start a project" pre-selects the right chip. Add a new chip to `interestOptions` if none fits.
6. Aim for 4 `deliverables` (renders as a 2×2 grid) and 3 `tags`.

## Product: `src/content/products.ts`

1. Add or replace an entry (`Product` type). The shipped Relay / Fieldkit / Northstar entries are placeholders.
2. `status`: `live` (pulsing green), `beta`, or `soon` (CTA becomes "Join the waitlist").
3. `visual`: `agent`, `mobile` or `dashboard` picks the illustrated mock. For real screenshots, see "Using real screenshots" in `docs/content-guide.md`.
4. `highlight` is the big number on the right of the homepage row. Keep it honest and verifiable.
5. `url` (optional) adds a "Visit" button on the detail page.

## Removing

Delete the entry. Check nothing else references the slug:

```bash
grep -rn "the-slug" src
```

## Writing style

Short and concrete, matching the existing entries: one-line `summary`/`tagline`, 2–3 sentence `description`, no buzzword stacks. Claims and numbers must be true for the business.

## Verify

`npm run check && npm run build`, confirm the new `/services/<slug>` or `/products/<slug>` appears as static in the build output, and look at the card, the detail page and the footer in the browser.
