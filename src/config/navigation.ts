import type { NavItem } from "@/types/content";

/** Primary header navigation. */
export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "MCP", href: "/mcp" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

/** Extra footer links that aren't services or products. */
export const companyNav: NavItem[] = [
  { label: "How we work", href: "/#process" },
  { label: "The zero promise", href: "/#why-us" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

/** Legal pages, linked in the footer's bottom bar. */
export const legalNav: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
