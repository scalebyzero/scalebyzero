import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
  /** Retired URLs. Keeps old links and search results working. */
  async redirects() {
    const to = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      to("/services/web-apps", "/services#web"),
      to("/services/mobile-apps", "/services#mobile"),
      to("/services/ai-solutions", "/services#ai"),
      to("/services/product-design", "/services"),
      to("/services/backend-integrations", "/services"),
      to("/services/workflow-automation", "/services#ai"),
      to("/products/northstar", "/products"),
      to("/products/relay", "/products"),
      to("/products/fieldkit", "/products"),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
