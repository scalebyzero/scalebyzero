/**
 * localStorage wrappers that never throw (private mode, blocked storage, SSR).
 * Use only for per-visitor conveniences such as theme and sound preference.
 */
export const safeStorage = {
  get(key: string): string | null {
    try {
      return typeof window === "undefined" ? null : window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Storage unavailable: the preference simply won't persist.
    }
  },
};
