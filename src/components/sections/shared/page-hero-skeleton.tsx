import { Container } from "@/components/ui/container";

/**
 * Placeholder with the same footprint as <PageHero>. Used by `loading.tsx`
 * in dynamic segments so navigations show UI instantly while params resolve.
 */
export function PageHeroSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading" className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="absolute inset-0 bg-dots mask-fade-b" />
      <Container className="relative grid animate-pulse items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="h-3 w-24 bg-accent/20" />
          <div className="mt-8 h-12 w-3/4 bg-surface-2 md:h-16" />
          <div className="mt-6 h-4 w-full max-w-lg bg-surface-2" />
          <div className="mt-3 h-4 w-2/3 max-w-md bg-surface-2" />
          <div className="mt-10 flex gap-4">
            <div className="h-12 w-40 bg-accent/20" />
            <div className="h-12 w-32 bg-surface-2" />
          </div>
        </div>
        <div className="h-64 border border-line bg-surface" />
      </Container>
    </section>
  );
}
