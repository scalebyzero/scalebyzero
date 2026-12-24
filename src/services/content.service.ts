import { caseStudies } from "@/content/case-studies";
import { closingCta, faqs, founders, hero, heroTerminal, processSteps, stats, zeroPromises } from "@/content/home";
import { privacyPolicy, termsOfService } from "@/content/legal";
import { mcpPage } from "@/content/mcp";
import { products } from "@/content/products";
import { auditOffer, includedInEveryBuild, services } from "@/content/services";
import type { LegalDocument, Product, Service } from "@/types/content";

/**
 * Content access layer.
 *
 * Pages and sections read content through this service instead of importing
 * `src/content/*` directly. Today it returns static data. When a CMS or API
 * arrives, change this file: make the functions async, add `"use cache"`,
 * and update callers to `await` them.
 */
export const contentService = {
  getHome() {
    return { hero, heroTerminal, founders, processSteps, stats, zeroPromises, faqs, closingCta };
  },

  getFaqs() {
    return faqs;
  },

  getServices(): Service[] {
    return services;
  },

  getServiceById(id: string): Service | null {
    return services.find((service) => service.id === id) ?? null;
  },

  getIncludedInEveryBuild() {
    return includedInEveryBuild;
  },

  getAuditOffer() {
    return auditOffer;
  },

  getCaseStudies() {
    return caseStudies;
  },

  getMcpPage() {
    return mcpPage;
  },

  getProducts(): Product[] {
    return products;
  },

  getProductBySlug(slug: string): Product | null {
    return products.find((product) => product.slug === slug) ?? null;
  },

  getPrivacyPolicy(): LegalDocument {
    return privacyPolicy;
  },

  getTerms(): LegalDocument {
    return termsOfService;
  },
};
