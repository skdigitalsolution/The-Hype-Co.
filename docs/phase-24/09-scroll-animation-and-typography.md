# Scroll Animation & Typography Verification (`SRV-06`)

**Motion Namespace:** `sports-detail` (`ServiceDetailLayout` + `sportsMotion.ts`)

## 1. Typographic Hierarchy & Overflow Checks
- **H1 Display:** Condensed uppercase `BUILT FOR THE` / `BIG MOMENT.` (`h1Count: 1`), paired with accessible canonical heading `Sports & Entertainment` and `3` decoupled floating sticker labels (`Sports`, `Concerts`, `Entertainment`).
- Across all **15 established viewports** and **4 zoom tiers (`100%`, `125%`, `150%`, `200%`)**, zero floating pills wrapped awkwardly or clipped (`pillIssues: 0`, `vp15Overflow: 0`, `zoomOverflow: 0`).

## 2. Scroll Progression, Reverse Scroll & Motion Recording
- **Scroll Sample States (`phase24-qa-report.json`):**
  - `0%`: Hero opacity `1`, active process step `"01"`
  - `25%..75%`: Scrubbed editorial text reveal & DrawSVG ray paths active
  - `100%`: Active process step transitions cleanly to `"05"`
  - Reverse scroll (`100% -> 25%`): Active process step reversibly updates back to `"01"` cleanly (`ScrollTrigger sports-detail-process-stages`)
- **Screencast Motion Evidence:**
  - Desktop `1440×900` -> `docs/phase-24/verification/animations/sports-1440.mp4`
  - Mobile `390×844` -> `docs/phase-24/verification/animations/sports-390.mp4`
- **Reduced Motion Fallback:** Emulating `prefers-reduced-motion: reduce` keeps hero video inactive (`heroPlaying: false`), removes auto-playback toggles (`videoToggleCount: 0`), and statically marks all 5 process stages complete (`processAllComplete: true`).
