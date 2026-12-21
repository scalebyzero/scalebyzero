import { services } from "@/content/services";

/** Options and copy for the contact form. */

/** The four services plus the audit. `value` is the service `id` (also the `?service=` query value). */
export const serviceOptions = [
  ...services.map((service) => ({ value: service.id, label: service.label })),
  { value: "audit", label: "1-week audit" },
] as const;

export const timelineOptions = [
  "Within a month",
  "In 1–3 months",
  "In 3–6 months",
  "Just exploring",
] as const;

export const contactSteps = [
  { title: "We reply within one business day", body: "From a senior engineer, not a sales rep." },
  { title: "30-minute scoping call", body: "We ask the questions that shape a good build." },
  { title: "Proposal in two business days", body: "Scope, timeline and price. No decks." },
];
