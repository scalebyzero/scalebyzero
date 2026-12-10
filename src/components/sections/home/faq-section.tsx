import { Reveal } from "@/components/animations/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { contentService } from "@/services/content.service";

export function FaqSection() {
  const faqs = contentService.getFaqs();

  return (
    <Section id="faq" aria-labelledby="faq-title">
      <SectionHeader id="faq-title" eyebrow="FAQ" title="The questions buyers actually ask." />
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
