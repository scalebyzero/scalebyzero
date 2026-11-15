---
name: add-section
description: Add a new content section to a page of this marketing site (homepage band, testimonials, FAQ, logos, pricing, etc.) following the framed-grid design system. Use when asked to "add a section", "add a block to the homepage", or "show X on the page".
---

# Add a section

Sections are server components in `src/components/sections/<page>/`, composed by the route in `src/app/`. Copy lives in `src/content/`, never inline.

## Steps

1. **Model the content.** Add a type to `src/types/content.ts` if needed, put the data in the right file under `src/content/` (homepage data goes in `home.ts`), and expose it through `src/services/content.service.ts` (e.g. extend `getHome()` or add `getFaqs()`).

2. **Create the component** at `src/components/sections/<page>/<name>-section.tsx`:

   ```tsx
   import { Reveal } from "@/components/animations/reveal";
   import { Section, SectionHeader } from "@/components/ui/section";
   import { contentService } from "@/services/content.service";

   export function FaqSection() {
     const faqs = contentService.getFaqs();
     return (
       <Section id="faq" aria-labelledby="faq-title">
         <SectionHeader id="faq-title" eyebrow="FAQ" title="Questions, answered." />
         <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
           {faqs.map((faq, i) => (
             <li key={faq.question} className="bg-surface">
               <Reveal delay={i * 0.06} className="h-full p-7 md:p-8">
                 <h3 className="text-lg font-semibold tracking-tight">{faq.question}</h3>
                 <p className="mt-2 text-[15px] leading-relaxed text-muted">{faq.answer}</p>
               </Reveal>
             </li>
           ))}
         </ul>
       </Section>
     );
   }
   ```

3. **Place it** in the page (`src/app/page.tsx` for home). Alternate `tone="muted"` with neighbours so bands read as separate. Optionally add `<HatchDivider />` between major sections.

4. **Interactive bits** (state, effects) go in a separate `"use client"` leaf component next to the section, like `process-timeline.tsx`. Keep the section itself a server component.

## Design checklist

- Wrap in `<Section>` (framed guide lines) and use `<SectionHeader>` for eyebrow/title/description/action.
- Grids of cells: `gap-px border border-line bg-line` wrapper with `bg-surface` cells.
- Semantic tokens only (`text-muted`, `border-line`, `text-accent`...). Square corners.
- Interactive cards: `data-spotlight` + `spotlight`, `data-sound="click"`, `data-sound-hover="tick"`.
- Entrances via `<Reveal>` with small staggered delays. Never animate layout properties.
- Headings in order (one `h1` per page, sections use `h2`, cards `h3`). Give the section `aria-labelledby`.
- If it should be linkable from the nav, give it an `id` and add it to `src/config/navigation.ts`.

## Verify

`npm run check`, then view the page in light + dark and at 375px wide.
