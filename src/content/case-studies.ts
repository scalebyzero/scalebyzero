import type { CaseStudy } from "@/types/content";

/**
 * Client work. Anonymous entries must stay anonymous: no client or product name,
 * links, screenshots or figures that would identify them, here or in comments.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: "climate-mcp",
    title: "MCP server for a Physical Risk Intelligence platform",
    note: "Client name withheld",
    tags: ["mcp", "physical-risk", "public-apis"],
    problem:
      "Physical Risk data sat behind public APIs. Getting an answer meant writing code against them or working through the product's own screens.",
    solution:
      "An MCP server over those public APIs, so an AI assistant can fetch climate risk data and answer questions about it in plain language.",
  },
];
