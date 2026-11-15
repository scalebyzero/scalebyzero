import type { Product } from "@/types/content";

/**
 * In-house products. These are PLACEHOLDERS: replace names, copy and
 * highlights with your real products before launch (see docs/content-guide.md).
 */
export const products: Product[] = [
  {
    slug: "relay",
    name: "Relay",
    category: "AI Agent",
    tag: "ai agent",
    status: "live",
    tagline: "An AI teammate that answers customers on WhatsApp, web chat and email.",
    description:
      "Relay learns from your docs, policies and past conversations, then resolves routine questions instantly and hands anything tricky to a human with full context.",
    features: [
      { title: "Grounded answers", body: "Replies come from your own knowledge base, with sources." },
      { title: "Human handoff", body: "Escalates to your team with the full conversation attached." },
      { title: "Every channel", body: "WhatsApp, web chat, email and Slack from one inbox." },
      { title: "Clear reporting", body: "See what was resolved, escalated and asked most." },
    ],
    platforms: ["Web", "WhatsApp", "Slack"],
    highlight: { value: "24/7", label: "always-on support" },
    visual: "agent",
  },
  {
    slug: "fieldkit",
    name: "Fieldkit",
    category: "Mobile App",
    tag: "mobile",
    status: "beta",
    tagline: "Scheduling, check-ins and job reports for teams that work on the move.",
    description:
      "Fieldkit gives field teams one app for their day: jobs, routes, photo reports and sign-offs, all of it working offline and syncing when signal returns.",
    features: [
      { title: "Offline-first", body: "Works in basements and back roads, syncs automatically." },
      { title: "Photo reports", body: "Capture, annotate and sign off jobs on site." },
      { title: "Live schedule", body: "Dispatch and reschedule from the web dashboard." },
      { title: "Attendance", body: "Geo-verified check-ins without the paperwork." },
    ],
    platforms: ["iOS", "Android", "Web"],
    highlight: { value: "0", label: "signal needed to work" },
    visual: "mobile",
  },
  {
    slug: "northstar",
    name: "Northstar",
    category: "Web App",
    tag: "analytics",
    status: "soon",
    tagline: "One dashboard for revenue, operations and product metrics. No spreadsheets.",
    description:
      "Northstar connects your payments, CRM and product data into a single live dashboard, with plain-language summaries of what changed and why.",
    features: [
      { title: "Connect in minutes", body: "Stripe, HubSpot, Postgres and more out of the box." },
      { title: "AI summaries", body: "A weekly brief on what moved and what needs attention." },
      { title: "Shared views", body: "One link for the whole team, investors included." },
      { title: "Alerts", body: "Get pinged when a metric drifts outside its range." },
    ],
    platforms: ["Web"],
    highlight: { value: "1", label: "source of truth" },
    visual: "dashboard",
  },
];
