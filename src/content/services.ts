import type { Offer, Service } from "@/types/content";

/**
 * The four services. Order here is display order on the homepage and /services.
 * `id` is the anchor on /services and the value the contact form preselects.
 * Voice: numbers over adjectives. No "seamless", "robust", "cutting-edge".
 */
export const services: Service[] = [
  {
    id: "web",
    title: "Web Apps",
    label: "Web app",
    icon: "globe",
    headline: "SaaS products, portals and internal tools that replace the spreadsheet.",
    summary: "Multi-tenant SaaS, customer portals and the internal tools your team runs from a spreadsheet today.",
    body: "We build the web app your product runs on: multi-tenant SaaS, customer portals, admin panels and the ops tools your team currently runs from a spreadsheet. Next.js, PostgreSQL, payments with Stripe, deployed with CI from day one. You get a clickable build in 14 days and a release every sprint after.",
    tags: ["saas", "portals", "internal-tools"],
    deliverables: [
      "Multi-tenant SaaS and admin panels",
      "Customer portals with real auth and roles",
      "Stripe payments, billing and subscriptions",
      "CI/CD and preview deploys from day one",
    ],
    offer: {
      name: "MVP Build",
      duration: "8–12 weeks",
      summary: "A production web app: auth, payments, admin and the core flows your first customers need.",
    },
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    label: "Mobile app",
    icon: "smartphone",
    headline: "iOS and Android from one codebase, on the backend you already have.",
    summary: "iOS and Android in React Native, on the API your web product already runs.",
    body: "Your web product proved people want it. Now they want it in their pocket. We build the iOS and Android app in React Native, reuse your existing API, and handle offline sync, push notifications, in-app payments and store launch. Fieldkit, our own field-team app, is built exactly this way.",
    tags: ["ios", "android", "one-codebase"],
    deliverables: [
      "iOS and Android from one React Native codebase",
      "Offline sync and push notifications",
      "In-app payments and subscriptions",
      "App Store and Play Store launch",
    ],
    offer: {
      name: "Mobile Companion App",
      duration: "6–8 weeks",
      summary: "iOS and Android apps on your existing backend, through store review and live.",
    },
  },
  {
    id: "mcp",
    title: "MCP Servers & Apps",
    label: "MCP server",
    icon: "cable",
    headline: "Make your product usable inside Claude, ChatGPT and Cursor.",
    summary: "An MCP server that lets Claude, ChatGPT and Cursor look things up and take actions in your product.",
    body: "Your users are starting their work in AI assistants. An MCP server gives those assistants safe, scoped access to your product, so they can look things up and take actions without a custom integration per platform. With MCP Apps, your interface comes along too: dashboards, forms and approvals that render inside the conversation. We design the tools, handle OAuth and permissions, and test across clients before launch.",
    tags: ["mcp", "claude", "chatgpt"],
    deliverables: [
      "Tool design scoped to what users actually ask for",
      "OAuth, permissions and per-user scopes",
      "MCP App UI: dashboards, forms and approvals in the chat",
      "Tested in Claude, ChatGPT and Cursor before launch",
    ],
    offer: {
      name: "MCP Server Sprint",
      duration: "2–3 weeks",
      summary: "A remote MCP server for your product with OAuth, tested across clients and ready to list.",
    },
    page: "/mcp",
  },
  {
    id: "ai",
    title: "AI Agents",
    label: "AI agent",
    icon: "bot",
    headline: "One agent, one workflow, live in production with a human in the loop.",
    summary: "One support, onboarding or ops agent in production, with evals and a cost-per-conversation dashboard.",
    body: "Most AI pilots never leave the demo. We pick one painful workflow (support, onboarding, internal ops), build the agent, the eval suite that proves it works, and the dashboard that shows what it costs per conversation. Relay, our own support agent, runs on the same patterns.",
    tags: ["agents", "rag", "evals"],
    deliverables: [
      "One agent on one workflow, grounded in your docs",
      "Eval suite you can rerun on every change",
      "Human handoff with the full conversation",
      "Cost-per-conversation dashboard",
    ],
    offer: {
      name: "AI Agent Pilot",
      duration: "4–6 weeks",
      summary: "One agent on one workflow, in production, with evals and a human in the loop.",
    },
  },
];

/** Shown under the four service cards. */
export const includedInEveryBuild = [
  "product design",
  "backend and APIs",
  "payments",
  "integrations",
  "CI/CD",
];

/** The low-risk first step, for buyers who don't know which service they need. */
export const auditOffer: Offer & { id: string; title: string; body: string } = {
  id: "audit",
  title: "Not sure which you need?",
  name: "Product & AI Audit",
  duration: "1 week",
  summary: "Where web, mobile, MCP or AI would pay off, plus a small proof of concept on your data.",
  body: "Start with the one-week Product & AI Audit. We review what you have, tell you where web, mobile, MCP or AI would actually pay off, and build a small proof of concept on your data.",
};
