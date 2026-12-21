# Motion

Motion should explain and delight, never block reading. Everything here respects `prefers-reduced-motion`.

## Motion building blocks (`src/components/animations/`)

| Component | What it does | Where |
| --- | --- | --- |
| `Reveal` | Fade + rise + de-blur on scroll into view. `immediate` animates on mount (above the fold); `delay` for staggering. | Everywhere |
| `ScrambleText` | Decodes text from random glyphs when visible. Best on mono text. | `Eyebrow`, 404 |
| `TypedTerminal` | Types terminal lines; statuses fade in when a line completes. | Hero |
| `ParticleField` | Canvas dot field that gathers and links dots around the cursor. Pauses off-screen and in hidden tabs. | Hero background |
| `CountUp` | Counts to a number when visible, without React re-renders. Set `from` above `value` to count **down** (the zero promise counts 6 → 0). | Why-us stats and zero promise |
| `ScrollProgress` | Accent bar tracking page scroll. | Root layout |
| `ProcessTimeline` | Rail fills with scroll; steps light up as it passes. | Process section |

CSS-only effects (in `globals.css`): `brackets` (hover corner marks), `spotlight` (cursor glow), `animate-float`, `animate-blink`, `animate-shimmer`.

### Conventions

- Easing: `EASE_OUT_EXPO` from `src/utils/motion.ts` (`cubic-bezier(0.16, 1, 0.3, 1)`). Durations 0.5–0.8s for entrances, ≤0.3s for hovers.
- Stagger lists with `delay={i * 0.06}`.
- Animate `opacity`, `transform` and `filter` only. Never animate layout properties.
- `MotionConfig reducedMotion="user"` disables transform animations for users who ask; custom timers/canvas check `useReducedMotion()` or `prefersReducedMotion()`. A global CSS rule shortens CSS animations to near-zero.
- Above-the-fold content uses `Reveal immediate` with short delays (≤0.3s) so it doesn't hurt LCP.
