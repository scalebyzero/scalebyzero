"use client";

import { useSyncExternalStore } from "react";
import { audioService } from "@/services/audio/audio.service";

/**
 * Read the sound preference and play UI sounds from client components.
 *
 * For server components, prefer the declarative attributes handled by
 * `SoundEffects`: `data-sound="click"` and `data-sound-hover="tick"`.
 */
export function useSound() {
  const enabled = useSyncExternalStore(
    audioService.subscribe,
    audioService.isEnabled,
    audioService.getServerSnapshot,
  );

  return {
    enabled,
    play: audioService.play,
    toggle: audioService.toggle,
    setEnabled: audioService.setEnabled,
  };
}
