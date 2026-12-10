import type { Faq, Founder, ProcessStep, StackGroup, Stat, TerminalLine, ZeroPromise } from "@/types/content";

/** Static on purpose: name the buyer and the promise once. No rotating words. */
export const hero = {
  eyebrow: "For startups · Web · Mobile · MCP · AI",
  title: "Web, mobile and AI products,",
  titleAccent: "built to ship.",
  description:
    "We design, build and run products for startups and growing businesses, from web and mobile apps to AI agents and assistant integrations. Flexible engagements, shaped around your goals.",
  primaryCta: "Book a 30-min scoping call",
  secondaryCta: { label: "See what a 1-week audit covers", href: "/services#audit" },
};

/**
 * The two founders, shown directly under the hero.
 * TODO before launch: add both people. The section is hidden while this is empty,
 * because a placeholder face is worse than none. Photos go in /public/team/.
 *
 * Example:
 *   { name: "Full Name", role: "Co-founder · Web & AI", history: "Eight years building ... at ...",
 *     photo: "/team/full-name.jpg", linkedin: "https://www.linkedin.com/in/..." }
 */
export const founders: Founder[] = [];

/** The brand promise. Rendered once, in the why-us section, each with its "so that" clause. */
export const zeroPromises: ZeroPromise[] = [
  {
    label: "middlemen",
    body: "The person on your call writes the code, so nothing gets lost in between.",
    from: 4,
  },
  {
    label: "surprise invoices",
    body: "Costs are agreed before work starts, so a change in scope never arrives as a surprise.",
    from: 3,
  },
  {
    label: "wasted sprints",
    body: "Every two-week sprint ships something you can use, so no sprint is a status meeting.",
    from: 6,
  },
];

export const heroTerminal: { title: string; lines: TerminalLine[] } = {
  title: "~/your-product",
  lines: [
    { prompt: "$", text: "scalebyzero new --client you" },
    { prompt: "›", text: "scoping call + proposal", status: "2 days" },
    { prompt: "›", text: "clickable build", status: "day 14" },
    { prompt: "›", text: "core flows with real users", status: "day 30" },
    { prompt: "›", text: "launch", status: "day 60–90" },
    { prompt: "→", text: "a release every sprint after" },
  ],
};

/** The spread, grouped by layer. List only what we would take on in a client build. */
export const techStack: StackGroup[] = [
  { label: "Web", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { label: "Mobile", items: ["React Native", "Expo", "iOS", "Android"] },
  { label: "Backend & data", items: ["Node.js", "Python", "PostgreSQL", "Redis", "Stripe"] },
  { label: "AI & MCP", items: ["MCP", "Claude", "OpenAI", "RAG", "pgvector"] },
  { label: "Cloud & delivery", items: ["AWS", "Vercel", "Docker", "GitHub Actions"] },
];

export const processSteps: ProcessStep[] = [
  {
    marker: "Day 1",
    title: "Scope & proposal",
    body: "A 30-minute scoping call, then a proposal within two business days.",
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
    title: "Launch",
    body: "In production, on your accounts, in your repository.",
  },
];

export const stats: Stat[] = [
  { value: 2, suffix: " days", label: "To a proposal (business days)" },
  { value: 14, suffix: " days", label: "To a clickable build" },
  { value: 2, suffix: " weeks", label: "Per sprint, every sprint ships" },
  { value: 2, label: "Senior engineers on your build" },
];

export const faqs: Faq[] = [
  {
    question: "How big is the team?",
    answer:
      "Two senior engineers. The people on the call are the people who write the code. There is no account manager and no junior bench.",
  },
  {
    question: "Where are you based?",
    answer: "India. We work remotely with startups and reply to every message within one business day.",
  },
  {
    question: "How do you price?",
    answer:
      "Per project, based on what you need. You get a proposal within two business days of a 30-minute scoping call, and we agree any change in scope or cost with you before the work starts.",
  },
  {
    question: "Who owns the code?",
    answer: "You do. The repository, the infrastructure accounts and the IP in the delivered work are yours.",
  },
];

export const closingCta = {
  title: "Tell us what you're building.",
  description: "A 30-minute scoping call, then a proposal within two business days.",
};
