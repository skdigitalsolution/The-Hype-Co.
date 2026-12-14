# Phase 21 — Motion & Route Lifecycle

## 1. Scoped GSAP Choreography
- `ServiceDetailLayout` registers namespace `'experiential-detail'` inside `useGSAP` with full `SplitText`, `DrawSVGPlugin`, and `matchMedia` revert on route unmount.
- `setupExperientialMotion` runs hero `.exp-hero-draw` DrawSVG sweeps, scrubs `.exp-journey-frame` into view (`experiential-journey-frame`), and runs discrete stage tracking (`experiential-journey-stages`) under a single existing Lenis instance.

## 2. 10-Cycle Multi-Route Navigation Verification
Tested `10` consecutive loops across all 6 routes:
`/` -> `/about` -> `/services` -> `/services/events-live-experiences` -> `/services/exhibitions-trade-shows-conferences` -> `/services/experiential-marketing-brand-activations` -> `/services` -> `/`.

| Check | Result Across Cycles 1–10 |
| :--- | :--- |
| Final Path & Title | `/` (`The Hype Co. \| Events, Exhibitions & Experiences`) |
| `h1Count` | `1` on all `10` cycles |
| `footerCount` | `1` on all `10` cycles |
| `scrollLocked` | `false` on all `10` cycles |
| `openDialogs` | `0` on all `10` cycles |
| Console / Failed Network | `0` console errors, `0` failed requests |

## 3. Motion Recordings
- Desktop roundtrip (`1440×900`): `docs/phase-21/verification/animations/experiential_desktop_1440x900.mp4`
- Mobile roundtrip (`390×844`): `docs/phase-21/verification/animations/experiential_mobile_390x844.mp4`
