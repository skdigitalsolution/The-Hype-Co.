# 07 — Accessibility & Reduced-Motion Support

## 1. Semantic Structure Without Misleading Routes

- `<section id="home-services" aria-labelledby="home-services-heading">` binds cleanly to `<h2 id="home-services-heading">Our Services</h2>`.
- All 8 categories render inside a semantic ordered list `<ol className="home-services-nodes">` matching canonical category order `01`–`08`.
- Decorative `<svg>` elements (`ServicesPath` ribbon and `ServiceIllustration` vectors) carry `aria-hidden="true"` and `focusable="false"`.
- Visual word-split spans (`wordBefore` / `badge` / `wordAfter`) sit inside `aria-hidden="true"`, paired directly with a `.sr-only` description inside each `<h3>` (`{category.title}: {ariaScope}`) so assistive technologies read exact confirmed titles cleanly.
- No placeholder `<a href="/services/...">` or fake sub-page links exist in Phase 11, avoiding broken navigation before Phase 15+ route creation.

## 2. Reduced-Motion Compliance (`prefers-reduced-motion: reduce`)

In [ServicesSection.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/ServicesSection.tsx), when `useReducedMotion()` is true:
- No `ScrollTrigger` or `scrub` timeline is registered.
- `gsap.set(activePath, { drawSVG: '0% 100%' })` renders the complete `#FF5400` path statically from entry to bottom-left exit.
- All 8 emblem badges and scope capsules are immediately rendered at `scale: 1, opacity: 1`.
- CSS rules inside `@media (prefers-reduced-motion: reduce)` disable emblem hover transforms and capsule transitions.
- Verified visually via Chromium emulation at `1440x900` in [reduced_motion_static_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-11/verification/animations/reduced_motion_static_1440x900.png).
