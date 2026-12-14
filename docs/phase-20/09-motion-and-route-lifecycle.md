# Phase 20 — Motion & Multi-Route Lifecycle

## 1. Motion Architecture
- Shared scroll choreography (`setupServiceDetailMotion`) runs inside `ServiceDetailLayout`'s scoped `useGSAP` block using namespace `'exhibitions-detail'`.
- Exhibition-specific animations (`setupExhibitionsMotion`) trace `.exhib-hero-draw` pavilion vectors via GSAP `DrawSVGPlugin` on load and scrub `.exhib-assembly-frame` into viewport without overriding React inline layer visibility (`opacity` transitions handled via CSS `.exhib-layer.is-visible`).
- Under `prefers-reduced-motion: reduce`, GSAP calls `drawSVG: '0% 100%'` and CSS locks `.exhib-layer` opacity to `1` immediately.

## 2. 10-Cycle Multi-Route Stress Verification
Automated Chromium stress check executed **10 consecutive full roundtrips**:
`/` -> `/about` -> `/services` -> `/services/events-live-experiences` -> `/services/exhibitions-trade-shows-conferences` -> `/services` -> `/`.

| Check Metric | Result Across Cycles 1–10 |
| :--- | :--- |
| Final landed path & title | `/` (`The Hype Co. \| Events, Exhibitions & Experiences`) |
| `h1Count` | `1` on every cycle |
| `footerCount` | `1` on every cycle |
| `scrollLocked` leaked | `false` on every cycle |
| `openDialogs` leaked | `0` on every cycle |
| Runtime console errors | `0` total across full QA suite |

## 3. Motion Recordings
- Desktop roundtrip (`1440×900`): `docs/phase-20/verification/animations/exhibitions_desktop_1440x900.mp4`
- Mobile roundtrip (`390×844`): `docs/phase-20/verification/animations/exhibitions_mobile_390x844.mp4`
