import type { MetadataRoute } from "next";
import { contentService } from "@/services/content.service";
import { absoluteUrl } from "@/utils/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/services", "/products", "/contact"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const serviceRoutes = contentService.getServices().map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const productRoutes = contentService.getProducts().map((product) => ({
    url: absoluteUrl(`/products/${product.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes];
}
