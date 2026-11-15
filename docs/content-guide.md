# Content guide

All copy lives in `src/content/` and brand settings in `src/config/site.ts`. Components contain no marketing copy beyond small structural labels.

Tone: short, direct, confident. Concrete promises ("proposal in 24 hours") over adjectives. Keep it minimal: one line where one line will do.

## Brand: `src/config/site.ts`

| Field | Effect |
| --- | --- |
| `name`, `legalName`, `tagline`, `description` | Header logo text, footer, metadata, JSON-LD, OG image |
| `motto` | Brand promise line ("Zero middlemen. Zero surprise invoices. Zero wasted sprints.") in the footer |
| `social` | Footer icons and JSON-LD `sameAs` |
| `announcement` | Blue bar above the header. Set to `null` to hide |
| `theme.default` | `"light"`, `"dark"` or `"system"` for first-time visitors |
| `sound.defaultEnabled`, `sound.volume` | UI sound defaults |

Email, site URL and booking link come from env vars (see [deployment](deployment.md)).

## Homepage: `src/content/home.ts`

`hero` (eyebrow, rotating words, CTAs), `zeroPromises` (the brand promise: shown as `0 middlemen · …` under the hero buttons and as count-down cards in the "scalebyzero." section; `from` is the number each card counts down from), `heroTerminal` (the typing terminal lines; `status` values starting with `✓` render green), `techStack` (ticker), `processSteps`, `stats` (numbers count up; use `prefix`/`suffix`), `closingCta`.

## Services: `src/content/services.ts`

Each entry becomes a card, a row on `/services`, a page at `/services/<slug>`, a footer link and a sitemap entry.

```ts
{
  slug: "web-apps",              // URL; keep stable once live
  title: "Web Apps",
  icon: "globe",                 // IconKey, see src/types/content.ts
  summary: "One line for cards.",
  description: "Two or three sentences for the detail page.",
  tags: ["saas", "dashboards"],  // shown as {saas}
  deliverables: ["...", "..."],  // 4 works best (2×2 grid)
  stack: ["Next.js", "..."],
  timeline: "8–12 weeks",
  engagement: "Fixed-fee project",
  featured: true,                // true = large card on the homepage (keep exactly 3)
}
```

To pre-select a contact-form interest from a service page, map the slug in `interestFromQuery` in `src/content/contact.ts`.

`engagementModels` (Build / Launch / Grow) power the "Ways to work with us" block on `/services`.

## Products: `src/content/products.ts`

> The three products shipped with the template (Relay, Fieldkit, Northstar) are **placeholders**. Replace them before launch.

```ts
{
  slug: "relay",
  name: "Relay",
  category: "AI Agent",
  tag: "ai agent",
  status: "live",                 // "live" | "beta" | "soon" ("soon" turns the CTA into "Join the waitlist")
  tagline: "One line.",
  description: "Used as the features heading on the detail page.",
  features: [{ title, body }],    // 4 works best
  platforms: ["Web", "iOS"],
  highlight: { value: "24/7", label: "always-on support" },
  visual: "agent",                // "agent" | "mobile" | "dashboard" illustrated mock
  url: "https://...",             // optional "Visit" button
}
```

### Using real screenshots

Put images in `public/products/` and render them with `next/image` in place of `<ProductMock>` (in `app/products/page.tsx` and `app/products/[slug]/page.tsx`). Add an `image` field to the `Product` type if you want it data-driven.

## Contact form: `src/content/contact.ts`

`interestOptions` (chips), `budgetOptions` (select), `interestFromQuery` (URL pre-selection), `contactSteps` (what happens next).

## Navigation: `src/config/navigation.ts`

`mainNav` for the header and mobile menu, `companyNav` for the footer's Company column. Services and Products footer columns are generated from content.
