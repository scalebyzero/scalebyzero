import type { Faq, ProcessStep } from "@/types/content";

/**
 * Copy for /mcp, the search landing page for MCP work.
 * Target queries: "MCP server development", "build MCP server for SaaS",
 * "MCP Apps development", "ChatGPT app development", "Claude connector for my product".
 */
export const mcpPage = {
  eyebrow: "MCP server development",
  title: "MCP servers and MCP Apps for SaaS products.",
  description:
    "We build the MCP server that lets Claude, ChatGPT and Cursor use your product, and the MCP App UI that renders your dashboards, forms and approvals inside the conversation.",
  /** What the buyer gets, written for the people searching for it. */
  points: [
    {
      title: "One server, every assistant",
      body: "MCP is the open protocol Claude, ChatGPT and Cursor use to call tools. Build the server once instead of one integration per platform.",
    },
    {
      title: "A Claude connector and a ChatGPT app",
      body: "The same remote MCP server is what users add as a connector in Claude and what powers an app in ChatGPT.",
    },
    {
      title: "Your UI inside the chat",
      body: "With MCP Apps, a tool can return an interactive view: a dashboard, a form, an approval step, rendered in the conversation.",
    },
    {
      title: "Scoped and permissioned",
      body: "OAuth sign-in, per-user scopes, and write actions that ask for confirmation. The assistant only sees what the user could.",
    },
  ],
  steps: [
    {
      marker: "Week 1",
      title: "Tool design & auth",
      body: "Which questions and actions users actually bring to an assistant, mapped to a small set of tools. OAuth wired to your existing accounts.",
    },
    {
      marker: "Week 2",
      title: "Server & MCP App UI",
      body: "The remote MCP server on your infrastructure, plus the in-chat views for the flows that need them.",
    },
    {
      marker: "Week 3",
      title: "Cross-client testing",
      body: "Tested in Claude, ChatGPT and Cursor, with docs and a listing-ready description.",
    },
  ] satisfies ProcessStep[],
  faqs: [
    {
      question: "What is an MCP server?",
      answer:
        "A small service that exposes your product to AI assistants through the Model Context Protocol: a set of tools the assistant can call to look things up or take actions, with the user's permissions.",
    },
    {
      question: "We already have a REST API. Why do we need MCP?",
      answer:
        "Your API is the foundation. The MCP server sits on top of it and shapes it for an assistant: fewer, task-shaped tools, descriptions the model can act on, and auth that works inside Claude and ChatGPT.",
    },
    {
      question: "Will it work in both Claude and ChatGPT?",
      answer:
        "Yes. Both support remote MCP servers. We test the same server in Claude, ChatGPT and Cursor before launch and note any client-specific differences.",
    },
    {
      question: "Who hosts it?",
      answer: "You do. The server runs on your infrastructure, and the repository is yours.",
    },
  ] satisfies Faq[],
};
