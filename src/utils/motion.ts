/** Shared motion tokens so every animation feels like part of one system. */

/** Expo-out: fast start, long soft landing. The default easing for reveals. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
