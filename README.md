# scalebyzero: marketing site

Marketing website for an IT services studio (web apps, mobile apps, AI solutions) with a showcase of in-house products. Built to start conversations: every page leads to a booked call or the contact form.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Zod. No backend; every route is statically prerendered.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
```

| Script | Does |
| --- | --- |
| `npm run dev` | Dev server with Turbopack |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run typecheck` | Generate route types + `tsc --noEmit` |
| `npm run lint` / `lint:fix` | ESLint (Next core-web-vitals + TS) |
| `npm run check` | Typecheck + lint |

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, founders (once added), services, stack, products, zero promise, process, FAQ, CTA |
| `/services` | Four services as anchored sections, plus the 1-week audit |
| `/mcp` | Search landing page for MCP server work |
| `/products`, `/products/[slug]` | Product showcase; one page per product |
| `/contact` | Lead form (`?service=` / `?product=` pre-select a service), embedded calendar |

Plus `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, a generated Open Graph image, 404 and error pages.

## Highlights

- **Design:** off-white canvas, framed grid with guide lines, square corners, electric-blue accent, mono labels. Light and dark themes with a circular view-transition switch.
- **Motion:** interactive particle "vector field" hero, typing terminal, text scramble, scroll-linked process timeline, count-ups, cursor spotlights, scroll progress. All respect `prefers-reduced-motion`.
- **Sound:** synthesised Web Audio UI sounds (no audio files), toggle in the header, preference remembered.
- **Production basics:** typed env, SEO metadata + JSON-LD, security headers, a11y (skip link, focus styles, labelled controls), zod-validated form with honeypot.

## Before launch

1. Set your brand in `src/config/site.ts` (name, socials, announcement).
2. Replace placeholder products in `src/content/products.ts`.
3. Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, and ideally `NEXT_PUBLIC_CONTACT_ENDPOINT` + `NEXT_PUBLIC_BOOKING_URL`.
4. Run `npm run check && npm run build`.

## Docs

- [Architecture](docs/architecture.md): folders, data flow, rendering
- [Design system](docs/design-system.md): tokens, components, layout rules
- [Content guide](docs/content-guide.md): editing copy, services and products
- [Motion & sound](docs/motion-and-sound.md): animation and audio building blocks
- [Deployment](docs/deployment.md): env vars, hosting, form endpoints

Working with Claude Code? See [CLAUDE.md](CLAUDE.md) and the project skills in `.claude/skills/`.
