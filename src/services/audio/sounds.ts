/**
 * Synthesised UI sounds (Web Audio API). No audio files to download.
 *
 * Each recipe schedules oscillators/noise on the given context, routed into
 * `out` (the master gain). Keep them short (< 400ms) and quiet: they should
 * feel like texture, not notifications.
 */

export type SoundName =
  | "tick"
  | "click"
  | "pop"
  | "toggleOn"
  | "toggleOff"
  | "whoosh"
  | "success"
  | "error";

export interface SoundRecipe {
  /** Minimum ms between two plays of this sound (prevents machine-gun hovers). */
  minInterval: number;
  play: (ctx: AudioContext, out: AudioNode, at: number) => void;
}

interface ToneOptions {
  type?: OscillatorType;
  freq: number;
  endFreq?: number;
  start: number;
  duration: number;
  gain: number;
  attack?: number;
}

function tone(ctx: AudioContext, out: AudioNode, o: ToneOptions): void {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const attack = o.attack ?? 0.004;

  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.freq, o.start);
  if (o.endFreq) osc.frequency.exponentialRampToValueAtTime(o.endFreq, o.start + o.duration);

  amp.gain.setValueAtTime(0.0001, o.start);
  amp.gain.exponentialRampToValueAtTime(o.gain, o.start + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, o.start + o.duration);

  osc.connect(amp).connect(out);
  osc.start(o.start);
  osc.stop(o.start + o.duration + 0.05);
}

const noiseBuffers = new WeakMap<AudioContext, AudioBuffer>();

function noiseBuffer(ctx: AudioContext): AudioBuffer {
  let buffer = noiseBuffers.get(ctx);
  if (!buffer) {
    buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noiseBuffers.set(ctx, buffer);
  }
  return buffer;
}

interface NoiseOptions {
  start: number;
  duration: number;
  gain: number;
  from: number;
  to: number;
  q?: number;
}

function sweep(ctx: AudioContext, out: AudioNode, o: NoiseOptions): void {
  const src = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();

  src.buffer = noiseBuffer(ctx);
  filter.type = "bandpass";
  filter.Q.value = o.q ?? 1.2;
  filter.frequency.setValueAtTime(o.from, o.start);
  filter.frequency.exponentialRampToValueAtTime(o.to, o.start + o.duration);

  amp.gain.setValueAtTime(0.0001, o.start);
  amp.gain.exponentialRampToValueAtTime(o.gain, o.start + o.duration * 0.35);
  amp.gain.exponentialRampToValueAtTime(0.0001, o.start + o.duration);

  src.connect(filter).connect(amp).connect(out);
  src.start(o.start);
  src.stop(o.start + o.duration + 0.05);
}

export const sounds: Record<SoundName, SoundRecipe> = {
  /** Hover: a tiny high blip. */
  tick: {
    minInterval: 60,
    play: (ctx, out, t) => tone(ctx, out, { freq: 2600, endFreq: 2000, start: t, duration: 0.035, gain: 0.025 }),
  },
  /** Press: a soft wooden tap. */
  click: {
    minInterval: 40,
    play: (ctx, out, t) => {
      tone(ctx, out, { type: "triangle", freq: 620, endFreq: 240, start: t, duration: 0.08, gain: 0.12 });
      tone(ctx, out, { freq: 1800, start: t, duration: 0.02, gain: 0.03 });
    },
  },
  /** Open/expand. */
  pop: {
    minInterval: 80,
    play: (ctx, out, t) => tone(ctx, out, { freq: 320, endFreq: 880, start: t, duration: 0.09, gain: 0.09 }),
  },
  toggleOn: {
    minInterval: 80,
    play: (ctx, out, t) => {
      tone(ctx, out, { type: "triangle", freq: 660, start: t, duration: 0.08, gain: 0.08 });
      tone(ctx, out, { type: "triangle", freq: 990, start: t + 0.07, duration: 0.12, gain: 0.08 });
    },
  },
  toggleOff: {
    minInterval: 80,
    play: (ctx, out, t) => {
      tone(ctx, out, { type: "triangle", freq: 990, start: t, duration: 0.08, gain: 0.07 });
      tone(ctx, out, { type: "triangle", freq: 620, start: t + 0.07, duration: 0.12, gain: 0.07 });
    },
  },
  /** Menu / panel transitions: an airy filtered-noise sweep. */
  whoosh: {
    minInterval: 150,
    play: (ctx, out, t) => sweep(ctx, out, { start: t, duration: 0.28, gain: 0.07, from: 350, to: 2600 }),
  },
  /** Form sent: a bright major arpeggio. */
  success: {
    minInterval: 400,
    play: (ctx, out, t) => {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) =>
        tone(ctx, out, { type: "triangle", freq, start: t + i * 0.085, duration: 0.32, gain: 0.08 }),
      );
    },
  },
  /** Validation error: two low, falling notes. */
  error: {
    minInterval: 300,
    play: (ctx, out, t) => {
      tone(ctx, out, { type: "triangle", freq: 240, start: t, duration: 0.12, gain: 0.1 });
      tone(ctx, out, { type: "triangle", freq: 180, start: t + 0.11, duration: 0.18, gain: 0.1 });
    },
  },
};
