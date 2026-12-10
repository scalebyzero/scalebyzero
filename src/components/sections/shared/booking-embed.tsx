import { siteConfig } from "@/config/site";

/** Calendly only reports bookings to the parent page when told it is embedded. */
function embedUrl(bookingUrl: string): string {
  const url = new URL(bookingUrl);
  if (url.hostname.endsWith("calendly.com")) {
    url.searchParams.set("embed_domain", new URL(siteConfig.url).hostname);
    url.searchParams.set("embed_type", "Inline");
  }
  return url.toString();
}

/** The scheduling calendar, inline. Anchored at #book, where "Book a call" buttons land. */
export function BookingEmbed({ bookingUrl }: { bookingUrl: string }) {
  return (
    <section id="book" aria-labelledby="book-title" className="relative scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h2 id="book-title" className="text-3xl font-semibold tracking-tight">
          Book a 30-min scoping call
        </h2>
        <iframe
          src={embedUrl(bookingUrl)}
          title="Booking calendar"
          loading="lazy"
          className="mt-8 h-[720px] w-full border border-line bg-surface"
        />
        <p className="mt-3 font-mono text-[12px] text-muted">
          Calendar not loading?{" "}
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Open it in a new tab
          </a>
        </p>
      </div>
    </section>
  );
}
