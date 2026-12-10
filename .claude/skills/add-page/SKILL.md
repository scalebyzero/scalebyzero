---
name: add-page
description: Add a new route/page to this Next.js 16 marketing site (e.g. /about, /careers, /case-studies, a landing page, or a dynamic /x/[slug] collection) with metadata, navigation, sitemap and Cache Components rules handled. Use when asked to create a new page or URL.
---

# Add a page

## Static page (e.g. `/about`)

1. Create `src/app/about/page.tsx`:

   ```tsx
   import { CtaBand } from "@/components/sections/shared/cta-band";
   import { PageHero } from "@/components/sections/shared/page-hero";
   import { buildMetadata } from "@/lib/seo";

   export const metadata = buildMetadata({
     title: "About",
     description: "One sentence for search results and social cards.",
     path: "/about",
   });

   export default function AboutPage() {
     return (
       <>
         <PageHero eyebrow="About" title="..." description="..." />
         {/* sections: see the add-section skill */}
         <CtaBand />
       </>
     );
   }
   ```

2. Put copy in `src/content/<page>.ts` and read it through `contentService`.
3. Add the route to `staticRoutes` in `src/app/sitemap.ts`.
4. Add a nav entry in `src/config/navigation.ts` (`mainNav` for the header, `companyNav` for the footer) if it should be discoverable.

## Dynamic collection (e.g. `/case-studies/[slug]`)

Cache Components is on, so:

- Export `generateStaticParams()` returning **at least one** param.
- Do **not** export `dynamicParams` (not allowed). Call `notFound()` for unknown slugs.
- Add a `loading.tsx` next to the page (`return <PageHeroSkeleton />`). It provides the Suspense boundary around `params` so navigations are instant. Without it, Next dev shows an "instant-shell-url-data" insight.
- Type props with the global helper: `props: PageProps<"/case-studies/[slug]">`, then `const { slug } = await props.params`.
- Build metadata in `generateMetadata` with `buildMetadata({ title, description, path })`.
- Add the generated URLs to `src/app/sitemap.ts`.

Follow `src/app/products/[slug]/` as the reference implementation.

## Rules

- No `new Date()`, `Date.now()` or `Math.random()` in server render paths. Move them to client effects/handlers.
- `useSearchParams()` in a client component must sit inside `<Suspense>` (see `src/app/contact/page.tsx`).
- Pages only compose sections. Logic belongs in `services/`, helpers in `utils/`.
- Before writing unfamiliar Next APIs, check `node_modules/next/dist/docs/` (this is Next 16; APIs differ from older versions).

## Verify

`npm run check && npm run build`. The new route must appear as `○` (static) in the build output. Then check it in the browser, light + dark, desktop + mobile.
