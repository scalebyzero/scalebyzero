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

`hero` (eyebrow, rotating words, CTAs), `zeroPromises` (the brand promise: shown as `0 middlemen · …` under the hero buttons and as count-down cards in the "scalebyzero." section; `from` is the number each card counts down from), `heroTerminal` (the typing terminal lines; `status` values starting with `✓` render green), `techStack` (grouped columns: `label` + `items`), `processSteps`, `stats` (numbers count up; use `prefix`/`suffix`), `closingCta`.

## Services: `src/content/services.ts`

Each entry becomes a homepage card, an anchored section on `/services`, a footer link and a contact-form option. The `Service` type in `src/types/content.ts` documents the fields; No prices are published; they are agreed per project. `id` is both the anchor and the `?service=` value.

`auditOffer` and `includedInEveryBuild` live in the same file. Copy for `/mcp` is in `src/content/mcp.ts`.

## Founders: `src/content/home.ts`

`founders` is empty and the section under the hero is hidden until you fill it in. Add name, role, a one-line history, a photo in `public/team/` and a LinkedIn URL for both people.

## Products: `src/content/products.ts`

> Before launch, give Relay and Fieldkit a real `metric` and a `tryUrl`. Leave them unset rather than invent them.

```ts
{
  slug: "relay",
  name: "Relay",
  category: "AI Agent",
  tags: ["ai agent"],
  status: "live",                 // "live" | "beta" | "soon" ("soon" turns the CTA into "Join the waitlist")
  tagline: "One line.",
  description: "Used as the features heading on the detail page.",
  features: [{ title, body }],    // 4 works best
  platforms: ["Web", "iOS"],
  metric: { value: "…", label: "…" },  // optional; one real, measured number
  visual: "agent",                // "agent" | "mobile" | "dashboard" illustrated mock
  tryUrl: "https://...",          // optional "Try it" link
}
```

### Using real screenshots

Put images in `public/products/` and render them with `next/image` in place of `<ProductMock>` (in `app/products/page.tsx` and `app/products/[slug]/page.tsx`). Add an `image` field to the `Product` type if you want it data-driven.

## Contact form: `src/content/contact.ts`

`serviceOptions` (chips, generated from services), `budgetOptions` and `timelineOptions` (selects), `contactSteps` (what happens next).

## Navigation: `src/config/navigation.ts`

`mainNav` for the header and mobile menu, `companyNav` for the footer's Company column. Services and Products footer columns are generated from content.
