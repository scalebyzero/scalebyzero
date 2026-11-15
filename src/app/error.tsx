"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

/** Route-level error boundary. Replace console.error with your error reporter (Sentry etc.). */
export default function ErrorBoundary({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="border-b border-line">
      <Container className="flex min-h-[50vh] flex-col items-start justify-center py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-danger">Something broke</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">That wasn&apos;t supposed to happen.</h1>
        <p className="mt-4 max-w-md text-ink-2">Try again, and if it keeps happening, let us know. We&apos;ll fix it fast.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button size="lg" onClick={retry}>
            Try again
          </Button>
          <ButtonLink href="/" size="lg" variant="secondary">
            Back home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
