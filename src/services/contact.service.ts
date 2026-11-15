import { z } from "zod";
import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import { contactSchema, type ContactData, type ContactFieldErrors } from "@/lib/schemas/contact";
import { fetchWithTimeout } from "@/utils/http";

export type ContactResult =
  | { ok: true; channel: "endpoint" }
  | { ok: true; channel: "mailto"; mailto: string }
  | { ok: false; reason: "validation"; fieldErrors: ContactFieldErrors }
  | { ok: false; reason: "network" | "server"; message: string };

function buildMailto(data: ContactData): string {
  const subject = `New project enquiry from ${data.name}`;
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.company && `Company: ${data.company}`,
    data.interests.length > 0 && `Interested in: ${data.interests.join(", ")}`,
    data.budget && `Budget: ${data.budget}`,
    "",
    data.message,
  ].filter((line) => line !== false && line !== "" && line !== undefined);
  const body = lines.join("\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Submits a contact enquiry.
 *
 * - With `NEXT_PUBLIC_CONTACT_ENDPOINT` set, POSTs JSON to it (Formspree,
 *   Basin, a webhook, or your own API later on).
 * - Without it, returns a prefilled `mailto:` link so no lead is lost while
 *   there is no backend.
 */
export async function submitContact(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, reason: "validation", fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  const data = parsed.data;

  // Bots fill the hidden field: pretend it worked and drop the submission.
  if (data.website) return { ok: true, channel: "endpoint" };

  if (!env.contactEndpoint) {
    return { ok: true, channel: "mailto", mailto: buildMailto(data) };
  }

  const payload = {
    name: data.name,
    email: data.email,
    company: data.company,
    interests: data.interests,
    budget: data.budget,
    message: data.message,
  };

  try {
    const response = await fetchWithTimeout(env.contactEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...payload, source: "website", submittedAt: new Date().toISOString() }),
    });

    if (!response.ok) {
      return {
        ok: false,
        reason: "server",
        message: `We couldn't send your message (error ${response.status}). Please email ${siteConfig.email}.`,
      };
    }
    return { ok: true, channel: "endpoint" };
  } catch {
    return {
      ok: false,
      reason: "network",
      message: `Network hiccup. Check your connection and try again, or email ${siteConfig.email}.`,
    };
  }
}
