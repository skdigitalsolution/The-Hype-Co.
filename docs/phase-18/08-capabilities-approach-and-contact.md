# 08 — Integrated Capabilities, Execution Approach & Contact Integration

## 1. Integrated Capabilities (`IntegratedCapabilitiesSection.tsx`)
- Eyebrow `(INTEGRATED CAPABILITIES)` -> Heading `EVERY DETAIL. ONE EXPERIENCE.`
- Connects all eight disciplines into four complementary workflow pairings (`Concept & Stage`, `Audience & Brand`, `Guests & Schedule`, `Live Crowd & Media`) beneath a bespoke dual-wave DrawSVG progress track (`#F9C8B3` -> `#FF5400`). No unsupported claims of exclusively in-house staffing are made.

## 2. Execution Approach (`ServiceApproachSection.tsx`)
- Asymmetric sticky left header `FROM BRIEF TO GROUND.` paired with 5 clean sequential steps (`01 Understand the brief` -> `05 Deliver on-ground execution`), each highlighted by a scrubbed bottom rule. Sticky positioning releases cleanly below `992px` and on short viewports (`<=520px`).

## 3. Closing CTA, Footer & Non-Destructive Service Preselection
- `ServicesContactSection` pairs `"WHAT'S YOUR NEXT BIG IDEA?"` with the shared `MagneticCTA` above the single global `<Footer />`.
- Clicking any service feature's `Enquire about ...` button passes `{ serviceId }` cleanly through `InteractionProvider.triggerContactAction` using a monotonically incrementing `preselectNonceRef` counter:
  - When `#contact-service` is empty, selects the requested service automatically.
  - When the user already selected another service or typed a draft (`"Meera Joshi"` + `"SRV-03"`), preserves the draft and displays an inline `.contact-preselect-banner` offering explicit `"Switch service"` (`"SRV-05"`) or `"Keep current"` control — verified live in `phase18-qa-report.json`.
- Also added explicit `Escape` dismissal handling in `ContactModal.tsx` alongside native `onCancel`, confirming `afterEscLock === false` in mobile-emulated drawer-to-modal handoffs.
