import { ButtonLink } from "@/components/ui/button";
import type { Offer } from "@/types/content";
import { cn } from "@/utils/cn";

/** Entry offer: name, duration, and a way to start. */
export function OfferCard({
  offer,
  href,
  cta = "Scope this with us",
  label = "Entry offer",
  className,
}: {
  offer: Offer;
  href: string;
  cta?: string;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex h-full flex-col border border-line bg-surface", className)}>
      <div className="border-b border-line px-6 py-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</p>
        <p className="mt-1 text-lg font-semibold tracking-tight">{offer.name}</p>
      </div>
      <dl className="border-b border-line px-6 py-4">
        <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Timeline</dt>
        <dd className="mt-1 font-medium">{offer.duration}</dd>
      </dl>
      <p className="px-6 py-4 text-[14px] leading-relaxed text-muted">{offer.summary}</p>
      <div className="mt-auto px-6 pb-6">
        <ButtonLink href={href} arrow className="w-full justify-center">
          {cta}
        </ButtonLink>
      </div>
    </div>
  );
}
