import type { Product } from "@/types/content";

/**
 * Products and websites we've built, shown side by side as proof we ship.
 * Real work only, never placeholders.
 *
 * - `metric`: one real, measured number (e.g. games played, cities live).
 *   Unset renders nothing. Never put an estimate here.
 * - `tryUrl`: a public demo, sandbox or store listing. Unset hides the "Try it" link.
 */
export const products: Product[] = [
  {
    slug: "hof",
    kind: "product",
    name: "Humans of Football",
    category: "Sports App",
    tags: ["sports", "web"],
    status: "live",
    tagline: "Book a pickup football game near you, play it recorded, and get your stats.",
    description:
      "HOF (Humans of Football) takes players from booking a slot to a recorded match, FIFA-style stats, a player card and a place on the city leaderboard. Booking works on the web and in the app with one account.",
    features: [
      { title: "Game booking", body: "Pick a game and slots, then pay by UPI, card or HOF Money." },
      { title: "Recorded matches", body: "Highlights, a full recap and your own clips arrive in the app the same week." },
      { title: "Player cards", body: "Overall rating and XP earned from recorded games, never bought." },
      { title: "City leaderboards", body: "Filter rankings by city, position and gender." },
    ],
    platforms: ["Web", "iOS", "Android"],
    metric: { value: "9", label: "Cities with pickup games" },
    shots: { desktop: "/work/hof-desktop.webp", mobile: "/work/hof-mobile.webp" },
    service: "mobile",
    tryUrl: "https://humansoffootball.in/",
  },
  {
    slug: "meghvarna",
    kind: "site",
    name: "Meghvarna Art Gallery",
    category: "Gallery Website",
    tags: ["art", "website"],
    status: "live",
    tagline: "The website of a Noida art gallery showing Indian modern and contemporary art.",
    description:
      "Meghvarna Art Gallery presents, preserves and appraises Indian modern and contemporary art. Its website brings the exhibitions, the collection, press coverage and visitor details together in one place.",
    features: [
      { title: "Exhibitions and events", body: "Past exhibitions and what's on, with the newest events first." },
      { title: "Art collection", body: "Work from masters such as M.F. Husain and Manjit Bawa to emerging artists." },
      { title: "Photo and press archive", body: "Event photographs, a short film, and newspaper and TV coverage." },
      { title: "Visits and enquiries", body: "Opening hours, directions, proposal requests and a newsletter sign-up." },
    ],
    platforms: ["Web"],
    shots: { desktop: "/work/meghvarna-desktop.webp", mobile: "/work/meghvarna-mobile.webp" },
    service: "web",
    tryUrl: "https://www.meghvarna.in/",
  },
  {
    slug: "sizzling-lights",
    kind: "site",
    name: "Sizzling Lights",
    category: "Online Store",
    tags: ["ecommerce", "website"],
    status: "live",
    tagline: "An online store for wall lights, pendant lights and table lamps, delivering across India.",
    description:
      "Sizzling Lights sells decorative lighting online. Shoppers browse by category, see prices and full specs, and order with cash on delivery.",
    features: [
      { title: "Shop by category", body: "Wall lights, pendant lights and table lamps, plus new arrivals and search." },
      { title: "Detailed product pages", body: "Photos, price, full specs and a delivery estimate in one place." },
      { title: "Bag and checkout", body: "Add to bag or buy now, with cash on delivery." },
      { title: "Orders and support", body: "An orders page for customers, plus help by phone, WhatsApp and email." },
    ],
    platforms: ["Web"],
    shots: { desktop: "/work/sizzling-lights-desktop.webp", mobile: "/work/sizzling-lights-mobile.webp" },
    service: "web",
    tryUrl: "https://sizzlinglights.in/",
  },
];
