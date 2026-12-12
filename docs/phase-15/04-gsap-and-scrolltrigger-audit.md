# 04 — GSAP & ScrollTrigger Audit

Inspection of centralized GSAP setup ([gsap.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/animations/core/gsap.ts)) and every scoped ScrollTrigger across the homepage.

## 1. Centralized Plugin & Context Hygiene

- `registerGsapPlugins()` registers `useGSAP`, `CustomEase`, `CustomBounce`, `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, and `MotionPathPlugin` once globally under `pluginsRegistered` guard across React StrictMode double mounts.
- Zero components call `ScrollTrigger.killAll()` globally; every component cleans up solely within its own `useGSAP({ scope })` or `gsap.matchMedia()` context.

## 2. Verified ScrollTrigger Inventory (`9` Instances on Desktop Homepage)

Reported and verified across [regression.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-14/verification/interactions/regression.json) and our live architecture review:

| # | ID | Owner Component | Trigger Element | Start / End | Pin / Scrub | Refresh Priority |
| ---: | :--- | :--- | :--- | :--- | :--- | ---: |
| 1 | `home-about-reveal` | `AboutSection.tsx` | `.home-about-stage` | `top top` / dynamic `+420..1440px` (`1.25 * vh`) | `pin: true`, `scrub: true` | `0` (default) |
| 2 | `home-showcase-marquee-velocity` | `ShowcaseMarquee.tsx` | `.home-showcase-marquee-band` | `top bottom` / `bottom top` | `pin: false`, velocity observer | `-1` |
| 3–8 | `home-showcase-card-0..5` | `ShowcaseGrid.tsx` | `[data-showcase-mask]` (×6) | `top 85%` / one-shot enter + reverse | `toggleActions: play none none reverse` | `-1` |
| 9 | `home-services-path` | `ServicesSection.tsx` | `.home-services-stage` | `top 70%` / `bottom 92%` | `pin: false`, `scrub: 1.2` | `-2` |

## 3. Refresh & Route Lifecycle Verification

- `About` (`0`) → `Showcase` (`-1`) → `Services` (`-2`) enforces strict top-to-bottom offset resolution after `document.fonts.ready` and resize events.
- `FAQSection.tsx` runs one debounced `ResizeObserver` (`200ms` clearTimeout debounce) triggering `ScrollTrigger.refresh(true)` only when actual `offsetHeight` changes on accordion switches.
- Route cycling (`/` ↔ `/about` × `10` consecutive cycles in [phase15-verification-report.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/regressions/phase15-verification-report.json)) confirmed clean teardown (`0` orphaned triggers on placeholder route) and deterministic re-creation on return without replaying the session preloader.
