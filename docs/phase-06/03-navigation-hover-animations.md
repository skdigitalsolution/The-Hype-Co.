# 03 — Desktop Navigation Pill Hover Choreography

## 1. Reference Baseline vs. Independent SVG Geometry
Phase 01 measured Two26 Studio `.navbar-link-btn` hover animation using GSAP `DrawSVGPlugin` (`~0.5s` forward flood, `1.4x` reverse playback). In [NavigationLink.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Header/NavigationLink.tsx), an independent organic sweeping path:
```xml
<path d="M-18,34 C45,10 120,38 198,16" strokeWidth="84" strokeLinecap="round" />
```
animates behind `.hype-nav-pill-label` (`z-index: 1`) without copying Two26's proprietary paths.

## 2. Timeline Lifecycle & Contrast
- Initialized once per pill via `useGSAP` (`paused: true`, `drawSVG: '0%'`, `ease: 'power2.inOut'`).
- **Hover / Focus Entrance:** `tl.timeScale(1).play()` draws `0% -> 100%` over `0.5s` (`MOTION_DURATION.navHover`), filling the `#FDF8F5` cream pill with `#FF5400` ([01_nav_hover_work_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/interactions/01_nav_hover_work_1440x900.png)).
- **Hover / Blur Exit:** `tl.timeScale(1.4).reverse()` sweeps back seamlessly at `1.4x` speed without spawning competing timelines during rapid pointer entry/exit.
- **Ink Contrast:** Keeping pill text `#000000` over `#FF5400` reproduces Two26's `Work` hover ink while maintaining high contrast (`6.52:1`) and adding `#FF5400` active border + `aria-current="page"` for current routes.
- **Reduced Motion Fallback:** `@media (prefers-reduced-motion: reduce)` hides `.hype-nav-pill-stroke` and swaps background cleanly on CSS `:hover`/`:focus-visible` ([06_reduced_motion_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/interactions/06_reduced_motion_1440x900.png)).
