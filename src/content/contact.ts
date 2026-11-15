/** Options and copy for the contact form. */

export const interestOptions = [
  { value: "web-app", label: "Web app" },
  { value: "mobile-app", label: "Mobile app" },
  { value: "ai-solution", label: "AI solution" },
  { value: "product-design", label: "Product design" },
  { value: "automation", label: "Automation" },
  { value: "product-demo", label: "Product demo" },
] as const;

export const budgetOptions = [
  "Not sure yet",
  "Under $10k",
  "$10k – $25k",
  "$25k – $50k",
  "$50k+",
] as const;

/** Maps `?service=` / `?product=` query values to a pre-selected interest. */
export const interestFromQuery: Record<string, string> = {
  "web-apps": "web-app",
  "mobile-apps": "mobile-app",
  "ai-solutions": "ai-solution",
  "product-design": "product-design",
  "workflow-automation": "automation",
  "backend-integrations": "web-app",
};

export const contactSteps = [
  { title: "We reply within one business day", body: "From a founder, not a sales rep." },
  { title: "30-minute scoping call", body: "We ask the questions that shape a good build." },
  { title: "Fixed-fee proposal in 24 hours", body: "Scope, timeline and price. No decks." },
];
