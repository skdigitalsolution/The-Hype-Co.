# 04 — Scroll-Triggered SVG Path Animation Architecture

## 1. GSAP DrawSVG & ScrollTrigger Configuration

Centralized animation parameters in [servicesMotion.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/servicesMotion.ts) and execution in [ServicesSection.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/ServicesSection.tsx) integrate cleanly into the shared `useGSAP` / Lenis lifecycle:

- **Trigger Element:** `.home-services-stage` (`stageRef`) rather than `<section>` header, keeping reveal progress proportional to the actual drawable ribbon bounds.
- **Scroll Bounds:** `start: 'top 70%'`, `end: 'bottom 92%'`, `scrub: 1.2`, `pin: false`, `invalidateOnRefresh: true`.
- **Priority Ordering:** `refreshPriority: -2` ensures Pinned About (`0`) and Showcase (`-1`) calculate their spacers before Services measures scroll offsets.
- **Tween:** Single linear timeline step `.fromTo(activePath, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', ease: 'none', duration: 1 })`.
- **Route & Breakpoint Cleanup:** `useGSAP({ scope: sectionRef, dependencies: [ready, reducedMotion, isMobile], revertOnUpdate: true })` automatically tears down stale ScrollTriggers cleanly on breakpoint switches or route changes.

## 2. End-of-Page Completion Finding & Resolution

Initial browser testing with `end: 'bottom 70%'` stopped path draw progress around `~94%` at `maxScroll` because `.home-services` ends `clamp(5.5rem, 12svh, 9.5rem)` (`~12%` of viewport height) below `.home-services-stage`. Adjusting `triggerEnd` to `'bottom 92%'` resolved this completely across every tested viewport, driving `#FF5400` to `100%` completion right to the bottom-left exit tip before reaching page bottom.
