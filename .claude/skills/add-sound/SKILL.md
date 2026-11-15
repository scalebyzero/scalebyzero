---
name: add-sound
description: Create a new synthesised UI sound or attach sounds to elements on this site (hover, click, success, transitions) using the Web Audio engine. Use when asked to add, change, or tune interface sounds, or to make an interaction "make a sound".
---

# Add or attach a UI sound

The engine lives in `src/services/audio/`. Sounds are code (Web Audio), not files.

## Attach an existing sound

Server or client component, declarative (preferred):

```tsx
<Link href="/x" data-sound="click" data-sound-hover="tick">...</Link>
```

Client component, imperative (for state-dependent sounds):

```tsx
const { play } = useSound();
play(isOpen ? "toggleOff" : "whoosh");
```

`Button`/`ButtonLink` already have `click` + `tick`. Don't add listeners per component; `SoundEffects` delegates globally.

## Create a new sound

1. Add the name to the `SoundName` union in `src/services/audio/sounds.ts`.
2. Add a recipe to `sounds` using the `tone()` and `sweep()` helpers:

   ```ts
   notify: {
     minInterval: 300,                       // ms; throttles repeats
     play: (ctx, out, t) => {
       tone(ctx, out, { type: "sine", freq: 880, start: t, duration: 0.12, gain: 0.07 });
       tone(ctx, out, { type: "sine", freq: 1320, start: t + 0.08, duration: 0.16, gain: 0.06 });
     },
   },
   ```

3. Use it via `data-sound="notify"` or `play("notify")`.
4. Add it to the table in `docs/motion-and-sound.md`.

## Sound design rules

- Under ~400ms, gain ≤ 0.12 (hover sounds ≤ 0.03). Texture, not notification.
- Always set `minInterval` so rapid events can't stack.
- Prefer `sine`/`triangle`; `square`/`sawtooth` get harsh fast.
- Hover sounds are mouse-only and only play after the first user gesture (browser autoplay policy). That's expected.
- Never play sound on page load or on scroll.
- Respect the toggle: `play()` is silent when muted. `{ force: true }` is only for confirming the mute itself.

## Verify

In the browser: click something first (unlocks audio), then trigger the sound with the toggle on and off. Listen on headphones at normal volume.
