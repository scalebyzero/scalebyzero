import type { Product } from "@/types/content";

/**
 * In-house products, shown as proof we ship.
 *
 * TODO before launch, per product:
 * - `metric`: one real, measured number (e.g. conversations resolved, jobs synced).
 *   Unset renders nothing. Never put an estimate here.
 * - `tryUrl`: a public demo, sandbox or store listing. Unset hides the "Try it" link.
 *
 * Northstar is not listed until it has a public beta or is replaced by a web case study.
 */
export const products: Product[] = [
  {
    slug: "relay",
    name: "Relay",
    category: "AI Agent",
    tags: ["ai agent"],
    status: "live",
    tagline: "An AI support agent that answers customers on WhatsApp, web chat and email.",
    description:
      "Relay answers from your docs, policies and past conversations, resolves routine questions, and hands anything tricky to a human with the full conversation attached.",
    features: [
      { title: "Grounded answers", body: "Replies come from your own knowledge base, with sources." },
      { title: "Human handoff", body: "Escalates to your team with the full conversation attached." },
      { title: "Every channel", body: "WhatsApp, web chat, email and Slack from one inbox." },
      { title: "Clear reporting", body: "See what was resolved, escalated and asked most." },
    ],
    platforms: ["Web", "WhatsApp", "Slack"],
    visual: "agent",
  },
  {
    slug: "hof",
    name: "Humans of Football",
    category: "Sports App",
    tags: ["sports", "web"],
    status: "live",
    tagline: "Book a pickup football game near you, play it recorded, and get your stats.",
    description:
      "HOF (Humans of Football) takes players from booking a slot to a recorded match, FIFA-style stats, a player card and a place on the city leaderboard. Booking works on the web and in the app with one account.",
    features: [
      { title: "Game booking", body: "Pick a game and slots, then pay by UPI, card or HOF Money." },
      { title: "Recorded matches", body: "Highlights, a full recap and your own clips arrive in the app the same week." },
      { title: "Player cards", body: "Overall rating and XP earned from recorded games, never bought." },
      { title: "City leaderboards", body: "Filter rankings by city, position and gender." },
    ],
    platforms: ["Web", "iOS", "Android"],
    metric: { value: "11", label: "Cities with pickup games" },
    visual: "match",
    tryUrl: "https://humansoffootball.in/",
  },
  {
    slug: "fieldkit",
    name: "Fieldkit",
    category: "Mobile App",
    tags: ["mobile"],
    status: "beta",
    tagline: "Scheduling, check-ins and job reports for teams that work on the move.",
    description:
      "Fieldkit gives field teams one app for their day: jobs, routes, photo reports and sign-offs. It works offline and syncs when signal returns. iOS and Android from one React Native codebase.",
    features: [
      { title: "Offline-first", body: "Works without signal and syncs automatically when it returns." },
      { title: "Photo reports", body: "Capture, annotate and sign off jobs on site." },
      { title: "Live schedule", body: "Dispatch and reschedule from the web dashboard." },
      { title: "Attendance", body: "Geo-verified check-ins without the paperwork." },
    ],
    platforms: ["iOS", "Android", "Web"],
    visual: "mobile",
  },
];
