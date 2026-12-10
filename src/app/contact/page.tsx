import { Suspense } from "react";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { BookingEmbed } from "@/components/sections/shared/booking-embed";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";
import { contactSteps } from "@/content/contact";
import { buildMetadata } from "@/lib/seo";
import { contentService } from "@/services/content.service";
import { padIndex } from "@/utils/format";

export const metadata = buildMetadata({
  title: "Book a scoping call",
  description:
    "Book a 30-minute scoping call or send your budget and timeline. We reply within one business day, with a proposal in two.",
  path: "/contact",
});

function FormSkeleton() {
  return (
    <div aria-hidden className="flex animate-pulse flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="h-[68px] bg-surface-2" />
        <div className="h-[68px] bg-surface-2" />
      </div>
      <div className="h-24 bg-surface-2" />
      <div className="h-40 bg-surface-2" />
      <div className="ml-auto h-12 w-40 bg-surface-2" />
    </div>
  );
}

export default function ContactPage() {
  // Which service a demo request for each product preselects.
  const serviceForVisual = { agent: "ai", mobile: "mobile", dashboard: "web", match: "mobile" } as const;
  const products = Object.fromEntries(
    contentService.getProducts().map((p) => [p.slug, { name: p.name, service: serviceForVisual[p.visual] }]),
  );
  const { bookingUrl } = siteConfig;

  return (
    <>
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="absolute inset-0 bg-dots mask-fade-b" />
      <Container className="relative grid gap-14 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Reveal immediate>
            <Eyebrow className="mb-5">Contact</Eyebrow>
            <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance md:text-6xl">
              Let&apos;s build something good.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-2 md:text-lg">
              Tell us where you are and where you want to be. No hard sell, ever.
            </p>
          </Reveal>

          <Reveal immediate delay={0.1}>
            <ol className="mt-12 border-t border-line">
              {contactSteps.map((step, i) => (
                <li key={step.title} className="flex gap-5 border-b border-line py-5">
                  <span className="font-mono text-[12px] text-accent">{padIndex(i + 1)}</span>
                  <div>
                    <p className="font-semibold tracking-tight">{step.title}</p>
                    <p className="mt-1 text-[14px] text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal immediate delay={0.15}>
            <div className="mt-10 space-y-2 font-mono text-[13px]">
              <p className="text-muted">
                Prefer email?{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-ink underline underline-offset-4 hover:text-accent">
                  {siteConfig.email}
                </a>
              </p>
              {bookingUrl && (
                <p className="text-muted">
                  Or{" "}
                  <a href="#book" className="text-ink underline underline-offset-4 hover:text-accent">
                    pick a time on the calendar
                  </a>
                </p>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal immediate delay={0.12}>
          <div className="border border-line bg-surface p-6 shadow-[0_24px_60px_-35px_rgb(0_0_0/0.25)] md:p-10">
            <Suspense fallback={<FormSkeleton />}>
              <ContactForm products={products} />
            </Suspense>
          </div>
        </Reveal>
      </Container>
    </section>
    {bookingUrl && <BookingEmbed bookingUrl={bookingUrl} />}
    </>
  );
}
