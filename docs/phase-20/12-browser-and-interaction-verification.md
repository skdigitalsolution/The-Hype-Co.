# Phase 20 — Browser & Interaction Verification

## 1. Browsers Executed
- **Google Chrome (Chromium 1255):** Passed all 15 viewports, 20 native zoom checks, 3 enlarged-font checks, interactive controls, 10 navigation cycles, and 10 uncached perf runs (`consoleErrors: 0`, `failedRequests: 0`).
- **Microsoft Edge (`msedge.exe`):** Passed desktop (`1440×900`) and mobile (`390×844`) renders on `/services/exhibitions-trade-shows-conferences` (`overflow: false`, `h1Count: 1`, `footerCount: 1`, `consoleErrors: 0`).
  - Screenshots: `docs/phase-20/verification/desktop/edge_exhibitions_1440x900.png`, `docs/phase-20/verification/mobile/edge_exhibitions_390x844.png`.
- **Vite Dev Server Parity (`127.0.0.1:5179`):** Confirmed `scrollHeight: 8738`, `overflow: false`, `h1Count: 1` matching preview (`8738`).

## 2. Visual Fix Caught & Re-Verified During QA
- **Finding:** Initial `1440×900` capture revealed the `.sdetail-hero-pill-c` (`Installation`) badge touching the lower corner of `"STAND OUT."`, and `ExhibitionCategoryEmblem` SVGs lacked `aria-hidden="true"`.
- **Resolution:** Moved `.sdetail-hero-pill-c` into open center-left negative space (`top: 52%; left: clamp(11.5rem, 22vw, 21.5rem)`), added `aria-hidden="true"` to all 6 category emblems, rebuilt `dist/`, and re-ran the full QA suite cleanly.
