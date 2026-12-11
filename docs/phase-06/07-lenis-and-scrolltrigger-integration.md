# 07 — Lenis & GSAP ScrollTrigger Integration

## 1. Single-Loop Controller ([lenis.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/animations/core/lenis.ts))
Activated application-wide in [AppProviders.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/AppProviders.tsx) (`<SmoothScrollProvider enabled>`):
- **Configuration:**
  - `duration: 1.1`
  - `easing: smoothOutExpo` (`Math.min(1, 1.001 - Math.pow(2, -10 * t))`)
  - `smoothWheel: true`
  - `syncTouch: false` (retains native crisp mobile touch inertia)
  - `autoRaf: false` (prevents duplicate internal `requestAnimationFrame` loops)
  - `anchors: true` (native `#hash` anchor smooth scrolling)
- **GSAP Synchronization:** Driven strictly by `gsap.ticker.add(onTickerTick)` (`lenis.raf(timeSeconds * 1000)`) with `gsap.ticker.lagSmoothing(0)`, forwarding scroll events (`lenis.on('scroll', ScrollTrigger.update)`).

## 2. Lifecycle, Cleanup & Accessibility Fallbacks
- [SmoothScrollProvider.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/SmoothScrollProvider.tsx) checks `useReducedMotion()`: whenever `prefers-reduced-motion: reduce` matches, Lenis is destroyed/skipped (`Lenis Active: false`), restoring instant native browser scrolling.
- Teardown cleans `gsap.ticker.remove(onTickerTick)`, `lenis.off(...)`, and `lenis.destroy()` inside `useEffect` cleanup for strict React 19 StrictMode parity.
- Route changes trigger `cleanupAllScrollTriggers()` and reset scroll cleanly via [RootLayout.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/layouts/RootLayout.tsx).
