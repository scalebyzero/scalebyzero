"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { AnalyticsEffects } from "./analytics-effects";
import { SoundEffects } from "./sound-effects";
import { SpotlightEffects } from "./spotlight-effects";

/** Client-side providers and global effects, mounted once in the root layout. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AnalyticsEffects />
      <SoundEffects />
      <SpotlightEffects />
      {children}
    </MotionConfig>
  );
}
