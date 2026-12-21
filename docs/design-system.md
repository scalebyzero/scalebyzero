# Design system

Inspired by technical, engineered product sites: an off-white canvas framed by thin vertical guide lines, square corners, 1px rules, mono uppercase labels and a single electric-blue accent.

## Tokens

Defined as CSS variables in `src/app/globals.css` and exposed to Tailwind via `@theme inline`. Components use **semantic names only**. Light or dark follows the visitor's system setting; there is no toggle.

| Token | Tailwind | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| `--bg` | `bg-bg` | `#fbfbfc` | `#0b0a09` | Page background |
| `--surface` | `bg-surface` | `#ffffff` | `#121110` | Cards, panels |
| `--surface-2` | `bg-surface-2` | `#f5f5f4` | `#1a1817` | Hover fills, muted bands |
| `--ink` | `text-ink` | `#1c1917` | `#f5f5f4` | Headings, primary text |
| `--ink-2` | `text-ink-2` | `#44403c` | `#d6d3d1` | Body text |
| `--muted` | `text-muted` | `#78716c` | `#a8a29e` | Secondary text, labels |
| `--line` | `border-line` | `#e7e5e4` | `#262321` | All rules and borders |
| `--line-strong` | `border-line-strong` | `#d6d3d1` | `#3a3532` | Hovered borders |
| `--accent` | `bg-accent` / `text-accent` | `#0a2bff` | `#4d63ff` | CTAs, highlights, eyebrows |
| `--accent-soft` | `bg-accent-soft` | `#eef1ff` | `#151a3d` | Selected chips, tints |

Status colours: `success`, `warning`, `danger`. To rebrand, change `--accent` / `--accent-hover` / `--accent-soft` in both themes, plus the hex in `icon.svg`, `manifest.ts` and `opengraph-image.tsx`.

## Typography

- **Sans:** Geist (`font-sans`). Headings `font-semibold` with negative tracking (`tracking-[-0.03em]`), `text-balance`.
- **Mono:** JetBrains Mono (`font-mono`). Eyebrows, tags, meta, numbers in lists.
- Eyebrow: `font-mono text-[11px] uppercase tracking-[0.18em] text-accent` (use `<Eyebrow>`).
- Scale: hero `text-[4.4rem]`, page title `md:text-6xl`, section title `md:text-[2.6rem]`, card title `text-2xl`, body `15px`/`16px`.

## Layout

- **Container:** `max-w-[1200px]`, `px-5 sm:px-8`, vertical guide lines from `md` up (`<Container>`).
- **Section:** full-bleed band with `border-b border-line`; framed container inside; `py-20 md:py-28` (`<Section>`). Stack sections directly so the lines join up. `tone="muted"` alternates bands.
- **Grids of cells:** wrap in `border border-line bg-line` with `gap-px`, cells `bg-surface`. The gap draws perfect 1px rules at any breakpoint.
- **Spacer:** `<HatchDivider />` adds a hatched band between major sections.
- **Corners:** square everywhere. Only status dots are round.

## Components

| Component | Notes |
| --- | --- |
| `Button` / `ButtonLink` | Variants `primary`, `secondary`, `ghost`, `inverse`; sizes `sm`/`md`/`lg`; `arrow` adds an animated arrow. Corner brackets appear on hover/focus (`brackets` utility). External links open in a new tab automatically. |
| `Section`, `SectionHeader`, `HatchDivider` | Section shell, heading block (eyebrow, title, description, right-aligned action). |
| `Eyebrow` | Mono label with scramble-in animation. |
| `Tag` | `{label}` chip. |
| `StatusBadge` | Live (pulsing), beta, coming soon. |
| `Field`, `Input`, `Textarea`, `Select` | Form controls with label, hint and error wiring. |
| `Icon` | Renders lucide icons by content key (`IconKey`). |
| `PageHero` | Inner-page header with optional `meta`, `actions`, `aside`. |
| `CtaBand` | Dark closing CTA; accepts custom title and target. |

## Signature utilities (globals.css)

- `bg-dots`, `bg-grid`, `bg-hatch`: background textures.
- `mask-fade-x`, `mask-fade-b`: edge fades.
- `brackets`: hover corner brackets. Colour via `[--bracket-color:...]`.
- `spotlight` + `data-spotlight`: cursor-following accent glow.

## Accessibility

- Visible `:focus-visible` outline in accent on every control.
- Skip link, landmark roles, `aria-current` on nav, labelled icon buttons.
- Decorative visuals are `aria-hidden`; animated text keeps an `sr-only` copy.
- Colour contrast: body text uses `ink-2`/`muted` on `bg`/`surface`, all AA at their sizes.
