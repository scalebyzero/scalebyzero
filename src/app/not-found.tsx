import { ScrambleText } from "@/components/animations/scramble-text";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Page not found", noIndex: true });

export default function NotFound() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="absolute inset-0 bg-dots mask-fade-b" />
      <Container className="relative flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Error 404</p>
        <h1 className="mt-4 font-mono text-7xl font-semibold tracking-tighter md:text-9xl">
          <ScrambleText text="LOST_" duration={1200} />
        </h1>
        <p className="mt-6 max-w-md text-lg text-ink-2">
          This page doesn&apos;t exist, or it shipped somewhere else. Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/" size="lg" arrow>
            Back home
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
