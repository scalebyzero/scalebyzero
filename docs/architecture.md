# Architecture

## Principles

1. **Static first.** No backend. Every route prerenders at build time; the site can be hosted on any CDN-backed Node host or Vercel.
2. **Content is data.** Copy lives in `src/content/`, typed by `src/types/content.ts`, and is read through `src/services/content.service.ts`. Swapping to a CMS later only changes the service.
3. **Server components by default.** Client components are small leaves for interaction (animations, toggles, form).
4. **One way to do each thing.** One button, one section shell, one reveal, one sound engine.

## Folder layout

```
src/
├── app/                      Routes (App Router). Pages compose sections.
│   ├── layout.tsx            Fonts, theme init script, providers, header/footer, JSON-LD
│   ├── page.tsx              Home
│   ├── services/[slug]/      Service detail (+ loading.tsx)
│   ├── products/[slug]/      Product detail (+ loading.tsx)
│   ├── contact/              Lead form
│   ├── sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg
│   └── not-found.tsx error.tsx globals.css
├── components/
│   ├── ui/                   Primitives (Button, Section, Container, Eyebrow, Tag, Field, Icon, Logo...)
│   ├── layout/               SiteHeader, MobileNav, SiteFooter, ThemeToggle, SoundToggle...
│   ├── sections/             home/, services/, shared/ (PageHero, CtaBand)
│   ├── animations/           Reveal, ScrambleText, WordRotator, CountUp, Marquee, TypedTerminal, ParticleField...
│   ├── visuals/              Illustrated product mocks
│   ├── forms/                ContactForm
│   └── providers/            AppProviders, SoundEffects, SpotlightEffects
├── content/                  services.ts, products.ts, home.ts, contact.ts
├── services/                 content.service, contact.service, analytics.service, audio/
├── config/                   site.ts, env.ts, navigation.ts
├── hooks/                    use-sound, use-theme
├── lib/                      seo.ts, schemas/contact.ts
├── types/                    content.ts
└── utils/                    cn, url, format, theme, storage, http, motion
```

### Layering

```
app (routes) → components/sections → components/ui + animations
                       ↓
               services (content, contact, analytics, audio)
                       ↓
               content / config / lib / utils
```

Lower layers never import from higher ones. `utils/` is pure and framework-free. `services/` may touch the network or browser APIs, never React.

## Rendering

- `cacheComponents` and `partialPrefetching` are enabled (Next 16 defaults for new apps).
- Dynamic segments (`[slug]`) export `generateStaticParams`, so every known slug is prerendered. `loading.tsx` gives them a Suspense boundary, which keeps client navigations instant while `params` resolves.
- Unknown slugs call `notFound()` (`dynamicParams` is unavailable with Cache Components).
- Anything time- or randomness-based runs in the browser only (effects, handlers, `useSyncExternalStore`), never during prerender.
- `/contact` reads `useSearchParams()` inside a `<Suspense>` boundary; the form skeleton is the static fallback.

## Client-side state

There is no global state library. Two tiny external stores use `useSyncExternalStore`:

- **Theme:** the `data-theme` attribute on `<html>` is the source of truth. An inline script sets it before paint (no flash); `useTheme` observes it.
- **Sound:** `audioService` holds the on/off preference (persisted in localStorage) and notifies subscribers; `useSound` reads it.

## Global delegated effects

Rather than wiring listeners into every component, `AppProviders` mounts two effect components that use event delegation on `document`:

- `SoundEffects`: `[data-sound]` on click, `[data-sound-hover]` on mouse enter, plus audio unlock on the first gesture.
- `SpotlightEffects`: writes `--mx`/`--my` on the hovered `[data-spotlight]` element.

This keeps cards and buttons as server components.

## Contact pipeline

`ContactForm` → `submitContact()` (`services/contact.service.ts`) → zod validation → either POST JSON to `NEXT_PUBLIC_CONTACT_ENDPOINT`, or return a prefilled `mailto:` link. A hidden honeypot field drops bot submissions. Analytics fires `contact_submitted`.

When a backend arrives, point the endpoint at it (or replace the fetch with a Server Action) without touching the form.
