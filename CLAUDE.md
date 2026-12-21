@AGENTS.md

# scalebyzero marketing site

Marketing site for an IT services studio: AI agents, MCP servers, web apps, mobile apps, plus a showcase of projects. Goal: turn visitors into booked calls and contact-form leads.

## Stack

- Next.js 16 (App Router, Turbopack, `cacheComponents` + `partialPrefetching` on), React 19, TypeScript strict
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`, no `tailwind.config`)
- `motion` (import from `motion/react`) for animation, `lucide-react` for icons, `zod` v4 for validation
- No backend. Every page is statically prerendered. The contact form posts to an optional external endpoint or falls back to `mailto:`.

## Commands

```bash
npm run dev        # http://localhost:3000
npm run check      # typecheck + lint; run before calling work done
npm run build      # production build; must show every route as static (○)
```

No test suite by design. Verify UI changes in the browser (light + dark, desktop + 375px mobile).

## Where things live

| Path | What |
| --- | --- |
| `src/app/` | Routes only. Pages compose sections; no business logic. |
| `src/components/ui/` | Primitives: `Button`, `Section`, `Container`, `Eyebrow`, `Tag`, `Field`... |
| `src/components/sections/` | Page sections grouped by page (`home/`, `services/`, `shared/`). |
| `src/components/animations/` | Reusable motion pieces (`Reveal`, `ScrambleText`, `ParticleField`...). |
| `src/components/layout/` | Header, footer, mobile nav. |
| `src/components/providers/` | Client providers and global delegated effects (analytics, spotlight). |
| `src/content/` | All copy and data (services, products, home, contact). Edit here, not in components. |
| `src/services/` | Side effects and data access: `content`, `contact`, `analytics`. |
| `src/config/` | `site.ts` (brand, announcement), `env.ts` (typed env), `navigation.ts`. |
| `src/utils/` | Pure helpers (`cn`, `url`, `format`, `http`, `motion`). |
| `src/lib/` | `seo.ts` metadata builder, `schemas/` (zod). |
| `docs/` | Architecture, design system, content, motion, deployment. |

## Rules

- **Content goes through `contentService`.** Pages and sections never import `src/content/*` directly (exception: small option lists in `content/contact.ts`).
- **AI first.** List AI agents and MCP before web and mobile everywhere: headlines, services, metadata, social card.
- **Server components by default.** Add `"use client"` only for state, effects or browser APIs. Keep client components leaf-sized.
- **Spotlight is declarative.** Use `data-spotlight` + the `spotlight` class. Don't add per-component listeners.
- **Theme follows the system.** Dark tokens live under `@media (prefers-color-scheme: dark)` in `globals.css`. No toggle, script or saved preference.
- **Design tokens only.** Use semantic classes (`bg-surface`, `text-muted`, `border-line`, `text-accent`). Never hard-code hex in components (the dark `CtaBand` is the one deliberate exception).
- **Square corners, 1px `border-line` rules, mono uppercase eyebrows.** See `docs/design-system.md`.
- **Every section uses `<Section>`** so the framed guide lines align; headings via `<SectionHeader>`.
- **Respect reduced motion.** `MotionConfig reducedMotion="user"` covers motion; canvas/timer animations must check `useReducedMotion()` / `prefersReducedMotion()`.
- **Cache Components constraints:** no `new Date()`, `Math.random()` or `Date.now()` during server render (use effects, event handlers, or `CurrentYear`-style `useSyncExternalStore`). Dynamic `[slug]` routes need `generateStaticParams` and a `loading.tsx` (Suspense around `params`). `dynamicParams` is not allowed; call `notFound()` for unknown slugs.
- **Metadata:** every page exports `metadata` or `generateMetadata` built with `buildMetadata()` from `src/lib/seo.ts`.
- **Env vars:** add to `src/config/env.ts` and `.env.example`; only `NEXT_PUBLIC_*` exists (no server).

## Project skills

Use these in `.claude/skills/` for common tasks: `add-section`, `add-page`, `add-offering` (service or product), `preflight` (pre-ship checks).
