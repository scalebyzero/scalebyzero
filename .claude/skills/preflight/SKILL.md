---
name: preflight
description: Run the pre-ship quality gate for this marketing site (typecheck, lint, production build, static-route check, content placeholders, env, visual QA in light/dark/mobile, a11y and reduced motion). Use before deploying, opening a PR, or when asked "is it ready to ship?".
---

# Preflight

Run each step and report pass/fail with evidence. Fix what you can; list what needs the user (env values, real content).

## 1. Code gates

```bash
npm run check     # next typegen + tsc --noEmit + eslint
npm run build
```

- Build must succeed with no warnings you introduced.
- Every route in the build table must be `○` (static) or a `[slug]` entry with its known paths listed. A plain dynamic `ƒ` route means something reads request data during render. Find and fix it.

## 2. Content and config

```bash
grep -rn "example.com" src .env* 2>/dev/null
grep -rn "PLACEHOLDER\|placeholder products" src/content
```

- `src/config/site.ts`: real `name`, `legalName`, social URLs, sensible `announcement` (or `null`).
- `src/content/products.ts`: every product listed is real, with a true `metric` and a working `tryUrl` (or neither).
- Stats and metrics are true for this business.
- Env vars documented in `docs/deployment.md` are set in the hosting provider.

## 3. Visual QA (dev server + browser)

For `/`, `/services`, one `/services/<slug>`, `/products`, one `/products/<slug>`, `/contact`, and a 404 URL:

- Light and dark theme (emulate `prefers-color-scheme`; the site follows the system setting).
- Desktop (1440px) and mobile (375px): no horizontal scroll (`document.documentElement.scrollWidth === clientWidth`), mobile menu opens/closes.
- No console errors or Next dev-overlay issues.
- Contact form: empty submit shows inline errors and focuses the first invalid field; `?service=ai-solutions` pre-selects the chip.

## 4. Accessibility and motion

- Tab through the header and a page: visible focus ring everywhere, skip link appears first.
- Icon-only buttons have `aria-label`s; decorative visuals are `aria-hidden`.
- Emulate `prefers-reduced-motion: reduce`: no typing, particle drift or count-up; content still fully visible.

## 5. SEO

- `/sitemap.xml` lists all routes on the production origin.
- `/robots.txt` points to the sitemap.
- `/opengraph-image` renders.
- Each page has a unique `<title>` and description.

## Report

Summarise as a checklist: passed, fixed (with file links), and blocked-on-user items.
