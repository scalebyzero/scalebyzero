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
  | "trending"
  | "cable";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

/** A defined way to start, shown on /services and /mcp. Pricing is agreed per project. */
export interface Offer {
  name: string;
  duration: string;
  summary: string;
}

export interface Service {
  /** Anchor id on /services (`/services#web`). Also the contact-form preselect value. */
  id: string;
  title: string;
  /** Short label for nav, contact form and footer. */
  label: string;
  icon: IconKey;
  /** Section headline on /services. */
  headline: string;
  /** One line used on homepage cards. */
  summary: string;
  /** The full pitch on /services. */
  body: string;
  /** Rendered as `{tag}` chips. */
  tags: string[];
  deliverables: string[];
  offer: Offer;
  /** Dedicated page, if one exists (e.g. /mcp). */
  page?: string;
}

/** A piece of client work, possibly anonymised. */
export interface CaseStudy {
  id: string;
  title: string;
  /** Shown under the title, e.g. "Client name withheld". */
  note?: string;
  tags: string[];
  problem: string;
  solution: string;
  /** One real, measured outcome. Leave unset rather than invent one. */
  result?: string;
}

/** One of the two people a client actually works with. */
export interface Founder {
  name: string;
  role: string;
  /** One line: what they did before. */
  history: string;
  /** Path under /public, e.g. /team/name.jpg. Without one, initials are shown. */
  photo?: string;
  linkedin?: string;
}

export type ProductStatus = "live" | "beta" | "soon";

/** Which illustrated mock to render for a product (see `components/visuals/product-mock`). */
export type ProductVisual = "agent" | "mobile" | "dashboard" | "match";

export interface ProductFeature {
  title: string;
  body: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** Short mono tags, each shown as a `{tag}` chip. */
  tags: string[];
  status: ProductStatus;
  tagline: string;
  description: string;
  features: ProductFeature[];
  platforms: string[];
  /** One real, measured number. Leave unset rather than invent one. */
  metric?: { value: string; label: string };
  visual: ProductVisual;
  /** Public "try it" URL (demo, store listing, sandbox). UTM tags are added on render. */
  tryUrl?: string;
}

/** One column of the homepage stack band. */
export interface StackGroup {
  label: string;
  items: string[];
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

export interface TerminalLine {
  prompt?: string;
  text: string;
  status?: string;
}

export interface Faq {
  question: string;
  answer: string;
}
