# Phase 22 — Interactive Corporate Experience Journey (`EVERY JOURNEY, CONNECTED.`)

## 1. Concept & Authenticity Framing

`MiceJourney.tsx` mounts via `ServiceDetailLayout`'s `showcaseSlot` (`MiceCorporateTravelPage.tsx`) presenting five grounded conceptual programme phases rather than a fake flight/hotel reservation tracker:
1. **`01 The Brief`** (`PHOTO-SEMINAR`) — Clarifying Purpose & Scope
2. **`02 Planning`** (`PHOTO-STAGE-RIG`) — Programme & Production Mapping
3. **`03 Arrival`** (`PHOTO-BANQUET`) — Hospitality & Welcome Flow
4. **`04 Experience`** (`PHOTO-CONF-HALL`) — Live Programme Delivery
5. **`05 Completion`** (`PHOTO-PODIUM`) — Clean Wrap-Up & Handover

---

## 2. Hybrid Photography, Connected SVG Route & Sync Architecture

- **Photographic Layer Stack:** Five real unbranded photographs stack inside `.mice-journey-media-stack` (`aspect-ratio: 16 / 10`), crossfading smoothly (`opacity 0.42s ease`) as stages advance without DOM layout jumps or broken crops.
- **Functional Connected Route Track:** Underneath the stage frame sits an accessible 5-node SVG orbital route (`viewBox="0 0 920 86"`) linking nodes `01..05` along a warm cream inactive path (`#E4D2C7`) and burnt-orange progressive active path (`#FF5400`, synchronized via `strokeDashoffset`), avoiding per-frame React renders.
- **Manual-to-Scroll Synchronization:** Initializes statically at Stage `05` on first load and under reduced motion so the full route reads immediately. Clicking, tapping, or using keyboard `ArrowUp / ArrowDown / ArrowLeft / ArrowRight / Home / End` records `manualLockProgressRef` (requiring `>= 16%` scroll progress delta before scroll re-claims stage control).
- **Explicit Conceptual Disclosure:** The aria-live readout card (`Stage 0X of 05`) explicitly clarifies that visuals represent illustrative corporate programme environments rather than a confirmed client itinerary.
