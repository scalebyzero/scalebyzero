/**
 * Provider-agnostic analytics.
 *
 * Calls whichever analytics global is present (Plausible, gtag, PostHog).
 * With none installed, it logs in development and does nothing in production.
 */

/** The conversion events we report on. Add new names here so they stay consistent. */
export type AnalyticsEvent =
  | "call_booked"
  | "form_submitted"
  | "outbound_email_click"
  | "sound_toggled";

type EventProps = Record<string, string | number | boolean | undefined>;

interface AnalyticsWindow extends Window {
  plausible?: (event: string, options?: { props?: EventProps }) => void;
  gtag?: (command: "event", event: string, params?: EventProps) => void;
  posthog?: { capture: (event: string, props?: EventProps) => void };
}

export const analytics = {
  track(event: AnalyticsEvent, props: EventProps = {}): void {
    if (typeof window === "undefined") return;
    const w = window as AnalyticsWindow;

    try {
      w.plausible?.(event, { props });
      w.gtag?.("event", event, props);
      w.posthog?.capture(event, props);
    } catch {
      // Analytics must never break the page.
    }

    if (process.env.NODE_ENV !== "production") {
      console.debug(`[analytics] ${event}`, props);
    }
  },
};
