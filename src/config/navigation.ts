import type { NavItem } from "@/types/content";

/** Primary header navigation. */
export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

/** Extra footer links that aren't services or products. */
export const companyNav: NavItem[] = [
  { label: "How we work", href: "/#process" },
  { label: "Why us", href: "/#why-us" },
  { label: "Contact", href: "/contact" },
];
