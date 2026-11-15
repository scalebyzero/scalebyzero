import { siteConfig } from "@/config/site";
import { safeStorage } from "@/utils/storage";
import { sounds, type SoundName } from "./sounds";

const STORAGE_KEY = "ws-sound";

type Listener = () => void;

interface WebkitWindow extends Window {
  webkitAudioContext?: typeof AudioContext;
}

/**
 * Tiny UI sound engine.
 *
 * - Lazily creates one AudioContext on the first user gesture (`unlock`),
 *   which browsers require before any audio can play.
 * - Persists the on/off preference and doubles as an external store for
 *   `useSyncExternalStore` (see `hooks/use-sound.ts`).
 * - Safe to import on the server: nothing touches `window` until called.
 */
class AudioService {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private enabled: boolean | null = null;
  private readonly listeners = new Set<Listener>();
  private readonly lastPlayed = new Map<SoundName, number>();

  constructor(
    private readonly defaultEnabled: boolean,
    private readonly volume: number,
  ) {}

  /** Current preference. Reads storage once, lazily. */
  isEnabled = (): boolean => {
    if (this.enabled === null) {
      const stored = safeStorage.get(STORAGE_KEY);
      this.enabled = stored === null ? this.defaultEnabled : stored === "on";
    }
    return this.enabled;
  };

  getServerSnapshot = (): boolean => this.defaultEnabled;

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  setEnabled = (value: boolean): void => {
    this.enabled = value;
    safeStorage.set(STORAGE_KEY, value ? "on" : "off");
    this.listeners.forEach((listener) => listener());
  };

  toggle = (): void => this.setEnabled(!this.isEnabled());

  /** Create/resume the AudioContext. Call from a user gesture handler. */
  unlock = (): void => {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
      if (!Ctor) return;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
  };

  /** Play a sound. `force` plays even when muted (used to confirm "sound off"). */
  play = (name: SoundName, { force = false }: { force?: boolean } = {}): void => {
    if (!force && !this.isEnabled()) return;
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master || ctx.state !== "running") return;

    const recipe = sounds[name];
    const now = performance.now();
    if (now - (this.lastPlayed.get(name) ?? 0) < recipe.minInterval) return;
    this.lastPlayed.set(name, now);

    try {
      recipe.play(ctx, master, ctx.currentTime + 0.005);
    } catch {
      // Audio must never break the page.
    }
  };
}

export const audioService = new AudioService(siteConfig.sound.defaultEnabled, siteConfig.sound.volume);
export type { SoundName };
