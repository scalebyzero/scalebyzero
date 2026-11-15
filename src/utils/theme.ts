import { safeStorage } from "@/utils/storage";

export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";

export const THEME_STORAGE_KEY = "ws-theme";

/**
 * Inline script that sets `data-theme` on <html> before first paint,
 * so a saved dark preference never flashes light.
 */
export function getThemeInitScript(fallback: ThemePreference): string {
  return `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=${
    fallback === "system"
      ? `matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"`
      : JSON.stringify(fallback)
  }}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
}

export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  safeStorage.set(THEME_STORAGE_KEY, theme);
}
