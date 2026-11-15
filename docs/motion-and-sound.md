# Motion & sound

Motion should explain and delight, never block reading. Everything here respects `prefers-reduced-motion`, and every sound is optional, quiet and short.

## Motion building blocks (`src/components/animations/`)

| Component | What it does | Where |
| --- | --- | --- |
| `Reveal` | Fade + rise + de-blur on scroll into view. `immediate` animates on mount (above the fold); `delay` for staggering. | Everywhere |
| `ScrambleText` | Decodes text from random glyphs when visible. Best on mono text. | `Eyebrow`, 404 |
| `WordRotator` | Cycles words with a blur-slide. | Hero headline |
| `TypedTerminal` | Types terminal lines; statuses fade in when a line completes. | Hero |
| `ParticleField` | Canvas dot field that gathers and links dots around the cursor. Pauses off-screen and in hidden tabs. | Hero background |
| `CountUp` | Counts to a number when visible, without React re-renders. Set `from` above `value` to count **down** (the zero promise counts 6 → 0). | Why-us stats and zero promise |
| `Marquee` | Infinite CSS ticker, pauses on hover. | Stack ticker |
| `ScrollProgress` | Accent bar tracking page scroll. | Root layout |
| `ProcessTimeline` | Rail fills with scroll; steps light up as it passes. | Process section |

CSS-only effects (in `globals.css`): `brackets` (hover corner marks), `spotlight` (cursor glow), `animate-float`, `animate-eq`, `animate-rise`, `animate-blink`, `animate-shimmer`.

The theme toggle uses the View Transitions API to reveal the new theme in a circle from the click point.

### Conventions

- Easing: `EASE_OUT_EXPO` from `src/utils/motion.ts` (`cubic-bezier(0.16, 1, 0.3, 1)`). Durations 0.5–0.8s for entrances, ≤0.3s for hovers.
- Stagger lists with `delay={i * 0.06}`.
- Animate `opacity`, `transform` and `filter` only. Never animate layout properties.
- `MotionConfig reducedMotion="user"` disables transform animations for users who ask; custom timers/canvas check `useReducedMotion()` or `prefersReducedMotion()`. A global CSS rule shortens CSS animations to near-zero.
- Above-the-fold content uses `Reveal immediate` with short delays (≤0.3s) so it doesn't hurt LCP.

## Sound (`src/services/audio/`)

All sounds are synthesised with the Web Audio API in `sounds.ts`. No audio files, no network.

| Name | Feel | Used for |
| --- | --- | --- |
| `tick` | tiny high blip | hover on interactive elements |
| `click` | soft wooden tap | button and link presses |
| `pop` | rising blip | expanding things |
| `toggleOn` / `toggleOff` | two-note up/down | sound and theme toggles |
| `whoosh` | filtered-noise sweep | opening the mobile menu |
| `success` | major arpeggio | form sent |
| `error` | two low notes | form validation failed |

### How to trigger

Declaratively (works in server components), handled by `SoundEffects`:

```tsx
<a data-sound="click" data-sound-hover="tick">...</a>
```

Imperatively in client components:

```tsx
const { play, enabled, toggle } = useSound();
play("success");
```

`Button` and `ButtonLink` already include `data-sound="click"` and `data-sound-hover="tick"`.

### Rules

- Browsers block audio until the first user gesture. `audioService.unlock()` runs on the first `pointerdown`/`keydown`; hover sounds start after that.
- Each recipe has `minInterval` throttling, so rapid hovers don't machine-gun.
- Hover sounds only fire for mouse pointers (not touch).
- Preference persists in `localStorage` (`ws-sound`). Default comes from `siteConfig.sound.defaultEnabled`.
- Keep new sounds under ~400ms and gains ≤0.12. Test with headphones at a normal volume.
