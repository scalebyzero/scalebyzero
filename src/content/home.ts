import type { Principle, ProcessStep, Stat, TerminalLine } from "@/types/content";

export const hero = {
  eyebrow: "Software studio · Web · Mobile · AI",
  titleLead: "We build",
  rotatingWords: ["web apps", "mobile apps", "AI agents", "products"],
  titleTail: "that ship and scale.",
  description:
    "One senior team that designs, builds and grows your software, from the first sketch to production and beyond.",
  primaryCta: "Book a 30-min call",
  secondaryCta: { label: "See our products", href: "/products" },
  microcopy: ["Proposal in 24h", "Fixed fee", "No decks"],
};

export const heroTerminal: { title: string; lines: TerminalLine[] } = {
  title: "~/your-next-product",
  lines: [
    { prompt: "$", text: "worksaas new --client you" },
    { prompt: "›", text: "scope + fixed-fee proposal", status: "24h" },
    { prompt: "›", text: "clickable prototype", status: "day 14" },
    { prompt: "›", text: "web app", status: "✓ live" },
    { prompt: "›", text: "ios + android", status: "✓ shipped" },
    { prompt: "›", text: "ai agent", status: "✓ online" },
    { prompt: "→", text: "ready to grow" },
  ],
};

export const techStack = [
  "Next.js",
  "React",
  "React Native",
  "TypeScript",
  "Node.js",
  "Python",
  "Swift",
  "Kotlin",
  "PostgreSQL",
  "AWS",
  "Claude",
  "OpenAI",
  "Stripe",
  "Supabase",
  "Docker",
];

export const processSteps: ProcessStep[] = [
  {
    marker: "Day 1",
    title: "Scope & proposal",
    body: "A 30-minute call, then a fixed-fee proposal within 24 hours.",
  },
  {
    marker: "Day 14",
    title: "First clickable build",
    body: "Real screens you can tap through. Not slides.",
  },
  {
    marker: "Day 30",
    title: "Core flows live",
    body: "Real users testing the product, with a release every sprint.",
  },
  {
    marker: "Day 60–90",
    title: "Launch & grow",
    body: "Ship to production, then measure, iterate and scale.",
  },
];

export const stats: Stat[] = [
  { value: 24, suffix: "h", label: "Proposal turnaround" },
  { value: 14, suffix: " days", label: "To a clickable build" },
  { value: 2, suffix: " weeks", label: "Per sprint, every sprint ships" },
  { value: 1, suffix: " team", label: "Design, build & growth" },
];

export const principles: Principle[] = [
  { title: "No middlemen", body: "You talk to the engineers and designers doing the work." },
  { title: "Fixed fees", body: "Clear scope, clear price. If scope changes, we re-quote together." },
  { title: "Ships every sprint", body: "Something real lands every two weeks." },
  { title: "AI-accelerated, human-owned", body: "AI drafts and tests. People decide what ships." },
];

export const closingCta = {
  title: "Tell us what you're building.",
  description: "A 30-minute call, a fixed-fee proposal in 24 hours, and no hard sell. Ever.",
};
