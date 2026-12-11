# 04 — Horizontal Square Marquee Animation

## 1. Track Geometry & Cloned Architecture ([ShowcaseMarquee.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/ShowcaseMarquee.tsx))
- Renders `3` repeated sets (`18` total `.home-showcase-slide` flex items via `<Fragment>`) with `aria-hidden="true"` on cloned sets `1` and `2` so screen readers encounter only the 6 canonical slides.
- Measures exact `tileWidth`, `gap`, and single-set span (`measuredSetWidth = slides[6].offsetLeft - slides[0].offsetLeft`) via `ResizeObserver` outside animation frames.

## 2. Single-Ticker Kinematics & Velocity Boost ([showcaseMotion.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/showcaseMotion.ts))
- Driven smoothly via `gsap.ticker.add(onTick)` + `gsap.quickSetter(track, 'x', 'px')`, wrapping seamlessly within `[-setWidth, 0]` with **zero DOM layout reads (`getBoundingClientRect`) per frame**.
- **Base Speed:** `144 px/s` right-to-left (`direction = -1`).
- **Scroll Reversal & Boost:** Scoped `ScrollTrigger.create({ id: 'home-showcase-marquee-velocity', refreshPriority: -1 })` samples vertical scroll velocity (`Math.abs(vel) >= 12`), flips direction (`+1` on upward scroll, `-1` downward), adds capped temporary velocity (`maxBoostPxPerSec: 420`), and decays smoothly (`Math.pow(0.92, deltaFrames)`).
- **Center Proximity Scale:** Applies `slides[i].style.transform = scale(0.95..1.0)` dynamically based on normalized distance from horizontal viewport center (`proximityRadiusFactor: 0.45`).
- **Live Verification (`49.02s`):** Verified continuous glitch-free wrapping across `t=0s`, `t=16.57s`, `t=49.02s`, `scale(0.953)` at center vs `scale(1)` at edges, clean upward reversal (`x: -685.6px -> -386.0px`), and functional `"Pause showcase reel"` / `"Play showcase reel"` button ([02_marquee_49s_loop_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/animations/02_marquee_49s_loop_1440x900.png)).
