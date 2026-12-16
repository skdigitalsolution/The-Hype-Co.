# Production Capabilities & Execution Process (`SRV-06`)

## 1. Section 05 — Production Capabilities (`BEHIND THE BIG STAGE.`)
- Left column pairs editorial copy with `PHOTO-STAGE-RIG` (stage lighting towers & folded risers) layered inside `.sports-cap-frame` beneath three animated orange spotlight beam paths (`.sdetail-cap-ray` drawn via GSAP DrawSVGPlugin on scroll entry).
- Right 2-column grid presents 6 factual capabilities (`01 Creative Event Concepts` through `06 On-Ground Execution`), disclosing vendor-coordination positioning cleanly.

## 2. Section 06 — Five-Stage Execution Sequence (`FROM FIRST PLAN TO FINAL CHEER.`)
Uses `ServiceProcessSection` (`variant: 'architectural'`) paired with `sportsMotion.ts` (`sports-detail` namespace):
1. `01 Understand the Occasion` -> `PHOTO-SEMINAR` (briefing & requirements discussion)
2. `02 Shape the Experience` -> `PHOTO-STAGE-SPOTS` (visual mood & lighting direction)
3. `03 Coordinate Production` -> `PHOTO-SOUND-CONSOLE` (technical sound & AV partner alignment)
4. `04 Prepare for Showtime` -> `PHOTO-STAGE-PREP` (authentic empty prepared venue stage & rigging ladders prior to entry — never disguised live concert footage)
5. `05 Bring It to Life` -> `PHOTO-SPORTS-STADIUM` (full live spectator crowd & event delivery)

ScrollTrigger (`sports-detail-process-stages`) dynamically updates `data-process-current`, `data-process-complete`, and `aria-current="step"` reversibly on both down-scroll and reverse-scroll, while reduced-motion mode sets static completion immediately.
