# Phase 21 — Interactive Brand Experience Journey (`FROM ATTENTION TO INTERACTION.`)

## 1. Conceptual 5-Stage Framework
Presents five planning stages in semantic HTML buttons (`[role="tablist"]`, keyboard ArrowUp/ArrowDown/ArrowLeft/ArrowRight/Home/End support) and a live `aria-live="polite"` readout beside an original 5-node connected orbital SVG (`ActivationJourney.tsx`):
- `01 Discover` — Inviting First Touchpoint
- `02 Explore` — Tactile Product & Brand Discovery
- `03 Interact` — Purposeful Participation
- `04 Connect` — Direct Message Alignment
- `05 Remember` — Cohesive Lasting Impression

## 2. Dual Scroll + Manual Interaction Policy
- **Initial / Reduced Motion:** Defaults to `Stage 05 of 05` so initial paint and `prefers-reduced-motion: reduce` users immediately see all five stages connected and readable without blank geometry.
- **Scroll Sync:** GSAP `ScrollTrigger` (`id: 'experiential-journey-stages'`) maps scroll progress cleanly (`0.0–1.0`) into discrete stages `1–5` without per-frame React re-renders (`lastEmittedStageRef` deduping).
- **Manual Override Handoff:** Selecting any stage via click or keyboard locks scroll updates within a `±0.16` scroll window (`manualLockProgressRef`) so automated scroll never immediately overrides deliberate user clicks; scrolling beyond `0.16` hands control smoothly back to scroll progression.

## 3. Verified QA Measurements (`phase21-qa-report.json`)
- Scroll sync top -> mid -> reverse: `Stage 03 of 05` -> `Stage 05 of 05` -> `Stage 03 of 05`.
- Rapid clicks (`1 -> 4 -> 3`): `selectedBtn: "true"`, `pillText: "Stage 03 of 05"`, `reachedNodes: 2`, `currentNodes: 1` (`experiential_journey_stage3.png`).
- Keyboard `ArrowUp` from Stage `03`: moved cleanly to `Stage 02 of 05`.
- Reduced motion initial state: `defaultStagePill: "Stage 05 of 05"`, `stageButtonsCount: 5`.
