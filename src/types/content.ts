/** Content models shared by `src/content/*` and the components that render them. */

export type IconKey =
  | "globe"
  | "smartphone"
  | "bot"
  | "palette"
  | "plug"
  | "workflow"
  | "sparkles"
  | "layers"
  | "rocket"
  | "trending";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface Service {
  slug: string;
  title: string;
  icon: IconKey;
  /** One line used on cards. */
  summary: string;
  /** Two or three sentences used on the detail page. */
  description: string;
  tags: string[];
  deliverables: string[];
  stack: string[];
  timeline: string;
  engagement: string;
  /** Featured services get the large cards on the homepage. */
  featured: boolean;
}

export type ProductStatus = "live" | "beta" | "soon";

/** Which illustrated mock to render for a product (see `components/visuals/product-mock`). */
export type ProductVisual = "agent" | "mobile" | "dashboard";

export interface ProductFeature {
  title: string;
  body: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** Short mono tag shown as `{tag}`. */
  tag: string;
  status: ProductStatus;
  tagline: string;
  description: string;
  features: ProductFeature[];
  platforms: string[];
  highlight: { value: string; label: string };
  visual: ProductVisual;
  /** Public product URL, if any. */
  url?: string;
}

export interface ProcessStep {
  marker: string;
  title: string;
  body: string;
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

/** One of the brand's "zero" promises. The number counts down from `from` to 0. */
export interface ZeroPromise {
  label: string;
  body: string;
  from: number;
}

export interface EngagementModel {
  name: string;
  icon: IconKey;
  summary: string;
  includes: string[];
  timeline: string;
}

export interface TerminalLine {
  prompt?: string;
  text: string;
  status?: string;
}
