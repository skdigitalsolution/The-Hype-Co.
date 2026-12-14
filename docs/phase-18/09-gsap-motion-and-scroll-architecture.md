# 09 — GSAP Motion Architecture, ScrollTrigger Inventory & Lenis Integration

All animations on `/services` run through [servicesPageMotion.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/services/animations/servicesPageMotion.ts) via a single React-scoped `useGSAP` block inside [ServicesPage.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/services/ServicesPage.tsx), coordinated with the single shared `Lenis` instance in `SmoothScrollProvider`.

## Registered Services Page ScrollTrigger Inventory
| Trigger ID / Tween Group | Trigger Element | Behavior & Cleanup |
| :--- | :--- | :--- |
| Hero SplitText + Pill bounce + Orbit stroke | `[data-services-hero-reveal]`, `.services-hero-pill`, `.services-hero-orbit` | Runs upon `hasCompletedPreloader === true`; reverts `SplitText` on unmount |
| `services-intro-words` | `[data-services-word-reveal]` | Scrubbed word color reveal (`#F8B89B` -> `#000000`, `scrub: 0.6`); `SplitText.revert()` on unmount |
| `services-heading-reveal-0..3` | `[data-services-reveal]` section headings | Line mask slide (`yPercent: 105 -> 0`, `once: true`) |
| `services-feature-0..7` | `[data-service-feature]` (`SRV-01`..`SRV-08`) | Responsive `matchMedia`: subtle `rotateX(7)` perspective settle (`>=992px`), smooth `y: 20` fade (`<=991px`); `mm.revert()` on unmount |
| `services-capabilities-path` | `.services-capabilities-stage` | `DrawSVGPlugin` scrubbed curve progression (`0% 0%` -> `0% 100%`, `scrub: 0.7`) |
| `services-approach-row-0..4` | `[data-services-approach-row]` | Horizontal bottom border `scaleX(0 -> 1)` scrub per stage |

## Reduced-Motion Behavior & Route Recordings
- Under `prefers-reduced-motion: reduce`, `setupServicesPageMotion` completes `.services-hero-orbit` and `.services-capabilities-path` immediately (`drawSVG: '0% 100%'`), leaves hero & all 8 features at `opacity: 1`, mounts zero `<video>` elements (`videoCount: 0`), and uses instant anchor scrolling.
- Motion capture evidence: [services_desktop_1440x900.mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-18/verification/animations/services_desktop_1440x900.mp4) and [services_mobile_390x844.mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-18/verification/animations/services_mobile_390x844.mp4).
