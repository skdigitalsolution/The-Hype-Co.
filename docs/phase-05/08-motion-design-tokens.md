# 08 — Motion Design Tokens Architecture

## 1. Canonical Motion Token File
Defined cleanly in [motionTokens.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/animations/presets/motionTokens.ts) and paired with CSS utility variables in [motion.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/motion.css). Lenis remains disabled globally until the dedicated interaction/homepage phase while the provider/hook plumbing stays intact.

## 2. Duration, Stagger, Offset & Easing Constants

| Category | Token | Value | Origin / Basis |
| :--- | :--- | :--- | :--- |
| Duration | `MOTION_DURATION.fast` | `0.2s` (`200ms`) | Implementation default (CSS hovers, micro-feedback) |
| Duration | `MOTION_DURATION.navHover` | `0.5s` (reverse `1.4x`) | **Measured** (`0.5s` forward, `1.4x` reverse on Two26 `.navbar-link-btn`) |
| Duration | `MOTION_DURATION.standard` | `0.45s` (`450ms`) | Implementation default (reference FAQ/modal est. `~0.35–0.6s`) |
| Duration | `MOTION_DURATION.slow` | `0.75s` | Reference-estimated hero/card reveal pacing |
| Duration | `MOTION_DURATION.marqueeLoop` | `20s` | Implementation default (reference est. `15–25s`) |
| Duration | `MOTION_DURATION.preloaderTotal` | `2.1s` | Reference-estimated preloader draw sequence (`~2.0–2.5s`) |
| Stagger | `tight` / `standard` / `relaxed` | `0.04s` / `0.08s` / `0.14s` | Implementation defaults for SplitText, pills, and cards |
| Offset | `revealY` / `subtleY` / `mediaY` | `36px` / `16px` / `48px` | Implementation defaults |
| Offset | `maskedTextYPercent` | `100%` | **Observed** (`.hero-pill-text` inside masked pills) |
| Offset | `magneticButtonFactor` / `Inner` | `0.35` / `0.15` | **Measured** (Two26 `.cta-btn` cursor tracking multipliers) |
| 3D Card | `MOTION_PERSPECTIVE_CARD` | `800px`, `Z:-4° Y:-16° X:25°`, `1.45 -> 1` | **Measured** inline DOM transform on Two26 `.project-card` |
| Ease | `standard` / `reveal` / `gentle` | `power3.out` / `power3.inOut` / `power2.out` | Implementation defaults |
| Ease | `linear` | `'none'` | **Measured** (ScrollTrigger scrubs & continuous marquees) |
| Ease | `magneticElastic` | `'elastic.out(1.1, 0.4)'` | **Measured** exact release ease on Two26 `.cta-btn` |

## 3. Reduced Motion Policy (`REDUCED_MOTION_POLICY`)
- Collapses reveal durations to `0.01s` (`CSS: 0.01ms !important`), disables `ScrollTrigger` pinning, marquee loops, 3D tilt entrances, and swaps hero video preferences toward poster-first images via `useReducedMotion()`.
- Live isolation test on `#motion` (`Trigger Token Reveal`) verified staggered `[data-motion-sample]` entrance via `@gsap/react` (`useGSAP`) and clean reduced-motion detection toggle via Chrome CDP `Emulation.setEmulatedMedia`.
