"use client";

import { useEffect } from "react";
import { env } from "@/config/env";
import { analytics } from "@/services/analytics.service";

/** True for a confirmed booking message from a Cal.com or Calendly embed. */
function isBookingConfirmed(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  const message = data as { event?: unknown; type?: unknown; fullType?: unknown };
  if (message.event === "calendly.event_scheduled") return true;
  const type = typeof message.fullType === "string" ? message.fullType : message.type;
  return typeof type === "string" && /bookingSuccessful/.test(type);
}

/**
 * Global, delegated conversion tracking. Components don't add listeners:
 * - any `mailto:` link click → `outbound_email_click`
 * - a booking confirmed inside the embedded calendar → `call_booked`
 * `form_submitted` is tracked where it happens.
 */
export function AnalyticsEffects() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href^='mailto:']");
      if (link) analytics.track("outbound_email_click", { path: window.location.pathname });
    };

    const calendarOrigin = env.bookingUrl ? new URL(env.bookingUrl).origin : null;

    const onMessage = (event: MessageEvent) => {
      // Only trust messages from the embedded calendar itself.
      if (event.origin !== calendarOrigin) return;
      if (isBookingConfirmed(event.data)) analytics.track("call_booked", { path: window.location.pathname });
    };

    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return null;
}
