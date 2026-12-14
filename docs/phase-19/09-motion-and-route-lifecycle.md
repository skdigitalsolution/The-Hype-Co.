# 09 — GSAP Motion Architecture, ScrollTrigger Ownership & Route Lifecycles

All animations on `/services/events-live-experiences` run via [serviceDetailMotion.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/service-detail/animations/serviceDetailMotion.ts) inside a scoped `useGSAP` hook inside `ServiceDetailLayout.tsx`.

## Registered Events Detail ScrollTrigger Inventory (`namespace: "events-detail"`)
| Trigger / Tween Group | Selector / Target | Behavior & Cleanup |
| :--- | :--- | :--- |
| Hero SplitText & Pills | `[data-sdetail-hero-reveal]`, `.sdetail-hero-pill` | Plays after `hasCompletedPreloader`; `SplitText.revert()` on cleanup |
| `events-detail-heading-0..4` | `[data-sdetail-reveal]` section display headings | Line-mask upward entrance (`once: true`) |
| `events-detail-intro-prose` | `[data-sdetail-word-reveal]` paragraphs | Gentle color scrub (`#6b5e57 -> #000000`, `scrub: 0.5`) |
| `events-detail-media-0..4` | `[data-sdetail-media-reveal]` Hero & Gallery frames | `matchMedia`: perspective settle (`rotateX: 6`, `>=992px`), crisp vertical fade (`<=991px`); `mm.revert()` on cleanup |
| `events-detail-cap-rays` | `.sdetail-cap-ray` (`3` stage spotlight sightlines) | `DrawSVGPlugin` beam entrance (`0% 0% -> 0% 100%`, `once: true`) |
| `events-detail-process-path` | `.sdetail-process-path` | `DrawSVGPlugin` scrubbed timeline arc (`scrub: 0.65`) |

Under `prefers-reduced-motion: reduce`, SVGs settle at `drawSVG: '0% 100%'`, Hero/Intro/Gallery stay `opacity: 1`, `0` `<video>` elements mount, and smooth-scroll falls back to native scroll cleanly.

Motion captures: [events_desktop_1440x900.mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-19/verification/animations/events_desktop_1440x900.mp4) and [events_mobile_390x844.mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-19/verification/animations/events_mobile_390x844.mp4).
