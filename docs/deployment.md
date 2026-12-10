# Deployment

## Environment variables

All variables are public (`NEXT_PUBLIC_*`) because there is no server code. They are inlined at **build time**, so rebuild after changing them. Template: `.env.example`. Typed access: `src/config/env.ts`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical origin for metadata, sitemap, OG URLs. No trailing slash. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Yes (prod) | Public inbox and the `mailto:` fallback. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Recommended | URL that receives form submissions as JSON `POST`. |
| `NEXT_PUBLIC_BOOKING_URL` | Optional | Cal.com/Calendly link for every "Book a call" button. Falls back to `/contact`. |

## Contact form endpoint

Without an endpoint, the form opens the visitor's email app with a prefilled message. To capture leads directly, set `NEXT_PUBLIC_CONTACT_ENDPOINT` to any service that accepts JSON:

- **Formspree / Basin / Getform:** paste the form endpoint URL.
- **Zapier, Make or n8n webhook:** route leads to Slack, a CRM or a sheet.
- **Your own API later:** same payload, no form changes.

Payload:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@company.com",
  "company": "Acme",
  "interests": ["Web app", "AI solution"],
  "budget": "$25k – $50k",
  "message": "…",
  "source": "website",
  "submittedAt": "2026-11-15T10:00:00.000Z"
}
```

Any 2xx response counts as success. Make sure the endpoint allows CORS from your domain.

## Hosting

### Vercel (simplest)

1. Import the repo, framework preset **Next.js**.
2. Add the env vars for Production (and Preview if you want).
3. Deploy. Every route is static, so it is served from the edge cache.

### Any Node host / Docker

```bash
npm ci
npm run build
npm start          # serves on PORT (default 3000)
```

Use Node 20.9+. Put a CDN in front for best performance.

## Pre-ship checklist

- [ ] `npm run check` passes (typecheck + lint)
- [ ] `npm run build` passes and lists every route as `○` (static)
- [ ] Brand, socials and announcement updated in `src/config/site.ts`
- [ ] Placeholder products replaced in `src/content/products.ts`
- [ ] Env vars set in the hosting provider
- [ ] Contact form tested end to end on the deployed URL
- [ ] `/sitemap.xml`, `/robots.txt` and `/opengraph-image` show the production domain
- [ ] Checked light + dark, desktop + mobile, and with reduced motion enabled

Security headers (`nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) are set in `next.config.ts`. Add a Content-Security-Policy there if you add third-party scripts (analytics, chat widgets).

## Analytics

`src/services/analytics.service.ts` forwards events to whichever of Plausible, GA4 (`gtag`) or PostHog is installed. Plausible loads when `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set; add each event below as a goal there. Events: `call_booked` (from the embedded calendar; test with a real booking), `form_submitted`, `outbound_email_click`, `sound_toggled`.
