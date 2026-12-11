# 06 — Animation & Smooth Scroll Architecture

**Implementations:**
- [`src/animations/core/gsap.ts`](file:///C:/Users/Home/Desktop/the-hype-co/src/animations/core/gsap.ts)
- [`src/animations/core/lenis.ts`](file:///C:/Users/Home/Desktop/the-hype-co/src/animations/core/lenis.ts)
- [`src/providers/SmoothScrollProvider.tsx`](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/SmoothScrollProvider.tsx)

---

## 1. Verified GSAP `3.15.1` Plugin Registration
All 6 required plugins from Two26 Studio's motion audit are officially packaged inside `gsap@3.15.1` and registered idempotently (`pluginsRegistered` guard) once in `AppProviders`:
- `useGSAP` (`@gsap/react@2.1.2`)
- `CustomEase`
- `CustomBounce`
- `ScrollTrigger`
- `SplitText`
- `DrawSVGPlugin`
- `MotionPathPlugin`

## 2. Lenis `1.3.30` + GSAP Ticker Synchronization Pattern
- **Single RAF Architecture:** `createLenisController()` disables Lenis's internal `autoRaf` loop and drives `lenis.raf(timeSeconds * 1000)` exclusively from `gsap.ticker.add(onTickerTick)` with `gsap.ticker.lagSmoothing(0)`.
- **ScrollTrigger Sync:** `lenis.on('scroll', ScrollTrigger.update)` keeps pinned/scrubbed triggers aligned frame-for-frame.
- **Lifecycle Hygiene:** Teardown cleanly calls `gsap.ticker.remove(onTickerTick)`, `lenis.off(...)`, and `lenis.destroy()` inside React `useEffect` cleanup (React 19 StrictMode safe).
- **Phase 04 State:** `SmoothScrollProvider` is mounted with `enabled={false}` so native browser scrolling remains completely unobstructed until Phase 05+ activation. Respects `useReducedMotion()` automatically when enabled.
