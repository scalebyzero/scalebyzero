import type { EngagementModel, Service } from "@/types/content";

/**
 * Services offered by the studio. Order here is display order.
 * Add or edit entries freely: routes, sitemap and nav update automatically.
 */
export const services: Service[] = [
  {
    slug: "web-apps",
    title: "Web Apps",
    icon: "globe",
    summary: "SaaS platforms, dashboards and portals that are fast, secure and built to scale.",
    description:
      "From multi-tenant SaaS to internal tools, we ship web products with clean architecture, real auth, payments and the dashboards your team actually uses.",
    tags: ["saas", "dashboards", "portals"],
    deliverables: [
      "Multi-tenant SaaS & admin dashboards",
      "Marketplaces, bookings & payments",
      "Customer portals & internal tools",
      "Marketing sites built to rank and convert",
    ],
    stack: ["Next.js", "React", "Node.js", "PostgreSQL"],
    timeline: "8–12 weeks",
    engagement: "Fixed-fee project",
    featured: true,
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    icon: "smartphone",
    summary: "iOS and Android apps that share one backend with your web product.",
    description:
      "Native-feel mobile apps built cross-platform where it makes sense and native where it matters, launched to both stores and wired to the same backend as your web app.",
    tags: ["ios", "android", "cross-platform"],
    deliverables: [
      "iOS & Android from one codebase",
      "Offline-first sync & push notifications",
      "In-app payments & subscriptions",
      "App Store & Play Store launch",
    ],
    stack: ["React Native", "Expo", "Swift", "Kotlin"],
    timeline: "8–12 weeks",
    engagement: "Fixed-fee project",
    featured: true,
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    icon: "bot",
    summary: "Agents and AI features that do real work, with a human in the loop.",
    description:
      "Support, sales and operations agents grounded in your own data, plus AI features inside the products you already run. Evaluated, guarded and monitored like any production system.",
    tags: ["agents", "rag", "copilots"],
    deliverables: [
      "Support, sales & ops agents",
      "Search & answers over your own data",
      "AI features inside existing products",
      "Evals, guardrails & monitoring",
    ],
    stack: ["Claude", "OpenAI", "LangGraph", "pgvector"],
    timeline: "3–6 weeks",
    engagement: "Project + optional care plan",
    featured: true,
  },
  {
    slug: "product-design",
    title: "Product Design",
    icon: "palette",
    summary: "Flows, interfaces and a design system your team keeps using.",
    description:
      "We map the flows, design the interface and hand over a living design system, so every screen after launch still looks like it belongs.",
    tags: ["ux", "ui", "design-systems"],
    deliverables: [
      "User flows & clickable prototypes",
      "High-fidelity UI for web & mobile",
      "Design system & component library",
      "Usability testing with real users",
    ],
    stack: ["Figma", "Framer", "Storybook"],
    timeline: "2–4 weeks",
    engagement: "Fixed-fee project",
    featured: false,
  },
  {
    slug: "backend-integrations",
    title: "Backend & Integrations",
    icon: "plug",
    summary: "APIs, payments, CRMs and third-party services wired together cleanly.",
    description:
      "Robust APIs and integrations that keep your data in sync: payments, CRMs, calendars, messaging and the long tail of tools your business depends on.",
    tags: ["apis", "payments", "integrations"],
    deliverables: [
      "REST & GraphQL APIs",
      "Payments, billing & payouts",
      "CRM, Slack & calendar integrations",
      "Cloud infrastructure & CI/CD",
    ],
    stack: ["Node.js", "Python", "AWS", "Stripe"],
    timeline: "2–6 weeks",
    engagement: "Fixed-fee project",
    featured: false,
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    icon: "workflow",
    summary: "Fixed-scope automations that remove manual work, with dashboards to prove it.",
    description:
      "We find the repetitive work slowing your team down and automate it end to end, from WhatsApp orders to CRM hygiene, with reporting that shows the hours saved.",
    tags: ["automation", "crm", "whatsapp"],
    deliverables: [
      "Process mapping & automation plan",
      "WhatsApp, email & CRM workflows",
      "Lead routing & lifecycle messaging",
      "Reporting dashboards",
    ],
    stack: ["n8n", "Make", "Zapier", "Postgres"],
    timeline: "3–4 weeks",
    engagement: "Project + optional care plan",
    featured: false,
  },
];

/** Ways to start working together, shown on /services. */
export const engagementModels: EngagementModel[] = [
  {
    name: "Build",
    icon: "layers",
    summary: "Take an idea to a production product.",
    includes: ["Scoping & design", "Web, mobile or AI build", "Launch & 4 weeks of support"],
    timeline: "8–12 weeks",
  },
  {
    name: "Launch",
    icon: "rocket",
    summary: "Brand, site and go-to-market for a product that exists.",
    includes: ["Brand & marketing site", "Analytics & SEO setup", "Launch assets"],
    timeline: "4–6 weeks",
  },
  {
    name: "Grow",
    icon: "trending",
    summary: "A senior team on retainer to keep shipping.",
    includes: ["Features every sprint", "AI & automation", "Monthly reporting"],
    timeline: "Monthly, 3-month minimum",
  },
];
