import { closingCta, hero, heroTerminal, principles, processSteps, stats, techStack } from "@/content/home";
import { products } from "@/content/products";
import { engagementModels, services } from "@/content/services";
import type { Product, Service } from "@/types/content";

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
    return { hero, heroTerminal, techStack, processSteps, stats, principles, closingCta };
  },

  getServices(): Service[] {
    return services;
  },

  getFeaturedServices(): Service[] {
    return services.filter((service) => service.featured);
  },

  getSupportingServices(): Service[] {
    return services.filter((service) => !service.featured);
  },

  getServiceBySlug(slug: string): Service | null {
    return services.find((service) => service.slug === slug) ?? null;
  },

  getEngagementModels() {
    return engagementModels;
  },

  getProducts(): Product[] {
    return products;
  },

  getProductBySlug(slug: string): Product | null {
    return products.find((product) => product.slug === slug) ?? null;
  },
};
