"use client";

import { useSound } from "@/hooks/use-sound";
import { analytics } from "@/services/analytics.service";
import { cn } from "@/utils/cn";

const BARS = [0.55, 1, 0.7, 0.85];

/** Sound on/off. Animated equaliser bars show the current state at a glance. */
export function SoundToggle({ className }: { className?: string }) {
  const { enabled, setEnabled, play } = useSound();

  const onClick = () => {
    const next = !enabled;
    setEnabled(next);
    play(next ? "toggleOn" : "toggleOff", { force: true });
    analytics.track("sound_toggled", { enabled: next });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      data-sound-hover="tick"
      aria-pressed={enabled}
      aria-label={enabled ? "Mute interface sounds" : "Enable interface sounds"}
      title={enabled ? "Sound on" : "Sound off"}
      className={cn("grid place-items-center text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink", className)}
    >
      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden>
        {BARS.map((height, i) => (
          <span
            key={i}
            className={cn(
              "w-[2px] origin-bottom bg-current transition-transform duration-300",
              enabled ? "animate-eq" : "scale-y-[0.2]",
            )}
            style={{ height: `${height * 100}%`, animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </span>
    </button>
  );
}
