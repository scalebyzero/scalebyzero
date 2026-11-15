"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";

const noop = () => () => {};

/**
 * The current year. Rendering `new Date()` during prerender is not allowed
 * with Cache Components, so the server uses the configured year and the
 * client swaps in the real one after hydration.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => siteConfig.copyrightYear,
  );
  return <>{year}</>;
}
