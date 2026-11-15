"use client";

import { useEffect } from "react";
import { audioService, type SoundName } from "@/services/audio/audio.service";

/**
 * Global, delegated sound triggers so server components can opt in with
 * plain attributes:
 *
 *   data-sound="click"        plays on click (mouse, touch or keyboard)
 *   data-sound-hover="tick"   plays when a mouse pointer enters the element
 *
 * Also unlocks the AudioContext on the first user gesture.
 */
export function SoundEffects() {
  useEffect(() => {
    const unlock = () => audioService.unlock();

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-sound]");
      const name = target?.dataset.sound as SoundName | undefined;
      if (name) audioService.play(name);
    };

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-sound-hover]");
      if (!target) return;
      const from = event.relatedTarget as Node | null;
      if (from && target.contains(from)) return; // moving between children
      audioService.play(target.dataset.soundHover as SoundName);
    };

    document.addEventListener("pointerdown", unlock, { capture: true });
    document.addEventListener("keydown", unlock, { capture: true });
    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", onPointerOver, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", unlock, { capture: true });
      document.removeEventListener("keydown", unlock, { capture: true });
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onPointerOver);
    };
  }, []);

  return null;
}
