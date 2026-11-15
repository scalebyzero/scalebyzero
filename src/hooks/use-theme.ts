"use client";

import { useCallback, useSyncExternalStore } from "react";
import { applyTheme, readTheme, type Theme } from "@/utils/theme";

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getServerSnapshot = (): Theme => "light";

/** Current theme, kept in sync with the `data-theme` attribute on <html>. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerSnapshot);
  const setTheme = useCallback((next: Theme) => applyTheme(next), []);
  return { theme, setTheme };
}
