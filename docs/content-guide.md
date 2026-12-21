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

Email, site URL and booking link come from env vars (see [deployment](deployment.md)).

## Homepage: `src/content/home.ts`

`hero` (eyebrow, rotating words, CTAs), `zeroPromises` (the brand promise: shown as `0 middlemen · …` under the hero buttons and as count-down cards in the "scalebyzero." section; `from` is the number each card counts down from), `heroTerminal` (the typing terminal lines; `status` values starting with `✓` render green), `processSteps`, `stats` (numbers count up; use `prefix`/`suffix`), `closingCta`.

## Services: `src/content/services.ts`

Order in the file is order on the site. AI agents and MCP come first, here and in every headline.

Each entry becomes a homepage card, an anchored section on `/services`, a footer link and a contact-form option. The `Service` type in `src/types/content.ts` documents the fields; No prices are published; they are agreed per project. `id` is both the anchor and the `?service=` value.

`auditOffer` and `includedInEveryBuild` live in the same file. Copy for `/mcp` is in `src/content/mcp.ts`.

## Founders: `src/content/home.ts`

`founders` is empty and the section under the hero is hidden until you fill it in. Add name, role, a one-line history, a photo in `public/team/` and a LinkedIn URL for both people.

## Products: `src/content/products.ts`

> List real products only. Leave `metric` and `tryUrl` unset rather than invent them.

```ts
{
  slug: "my-product",
  kind: "product",                // "product" (ours: "Try", "Request a demo") | "site" (a website we built: "Visit")
  name: "My Product",
  category: "Mobile App",
  tags: ["mobile"],
  status: "live",                 // "live" | "beta" | "soon" ("soon" turns the CTA into "Join the waitlist")
  tagline: "One line.",
  description: "Used as the features heading on the detail page.",
  features: [{ title, body }],    // 4 works best
  platforms: ["Web", "iOS"],
  metric: { value: "…", label: "…" },  // optional; one real, measured number
  shots: { desktop: "/work/my-product-desktop.webp", mobile: "/work/my-product-mobile.webp" },
  service: "mobile",              // service id the contact form preselects
  tryUrl: "https://...",          // optional "Try it" link
}
```

### Screenshots

Every product shows real screenshots, framed by `ProductShot`. Save two WebP files in `public/work/`: `<slug>-desktop.webp` (1280×800 at 2x, so 2560×1600) and `<slug>-mobile.webp` (390×844 at 2x, so 780×1688). The card backdrop takes its colours from the mobile shot. Avoid frames showing people who aren't part of the project.

## Contact form: `src/content/contact.ts`

`serviceOptions` (chips, generated from services), `timelineOptions` (select), `contactSteps` (what happens next).

## Navigation: `src/config/navigation.ts`

`mainNav` for the header and mobile menu, `companyNav` for the footer's Company column. Services and Products footer columns are generated from content.
