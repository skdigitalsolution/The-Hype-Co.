# 11 — Responsive, Chrome & Edge Cross-Browser Verification

## 1. Environments Verified & Unverified Boundaries

- **Verified Real Local Browsers (Automated CDP against Production Build `vite preview`):**
  - Google Chrome / Chromium (Playwright `chromium-1255`)
  - Microsoft Edge (`msedge.exe` installed on Windows)
- **Not Verified in Phase 28 (Explicit Limitations):**
  - Firefox and Apple Safari (macOS/iOS WebKit) were not run in this Windows environment.
  - Physical mobile/tablet hardware touch keyboards were not tested physically; mobile viewports and touch flags were tested via DevTools device emulation.

## 2. 15-Viewport Responsive Matrix (`Contact Us` + `Get a Quote`)

All `15` viewports in `docs/phase-28/verification/regressions/phase28-qa-report.json` passed cleanly (`vp15Issues: 0`, `closeVisible: true`, `quoteFieldsCount: 6`, zero document or modal horizontal overflow):

| Viewport | Tier | Contact Overflow (Doc / Modal) | Quote Overflow (Doc / Modal) | Close Pill Visible |
| :--- | :--- | :--- | :--- | :--- |
| `1920x1080` | Desktop | No / No | No / No | Yes |
| `1440x900` | Desktop | No / No | No / No | Yes |
| `1280x800` | Desktop | No / No | No / No | Yes |
| `1024x768` | Tablet | No / No | No / No | Yes |
| `992x800` | Desktop breakpoint | No / No | No / No | Yes |
| `991x800` | Tablet breakpoint | No / No | No / No | Yes |
| `768x1024` | Tablet | No / No | No / No | Yes |
| `767x844` | Mobile breakpoint | No / No | No / No | Yes |
| `480x844` | Mobile | No / No | No / No | Yes |
| `479x844` | Mobile | No / No | No / No | Yes |
| `430x932` | Mobile Large | No / No | No / No | Yes |
| `390x844` | Mobile Standard | No / No | No / No | Yes |
| `375x812` | Mobile Compact | No / No | No / No | Yes |
| `320x568` | Small Mobile | No / No | No / No | Yes |
| `568x320` | Landscape Mobile | No / No | No / No | Yes |

## 3. Native Zoom Scaling (Chrome & Microsoft Edge)

Tested open modal in `Get a Quote` mode at `100%`, `125%`, `150%`, and `200%` effective DPI scaling (`effW` `1440 -> 720`):
- **Chrome:** `zoomChromeIssues: 0` (`docOverflow: false`, `modalOverflow: false` across all 4 levels).
- **Microsoft Edge:** `zoomEdgeIssues: 0` (`docOverflow: false`, `modalOverflow: false` across all 4 levels).

## 4. Captured Visual Evidence

- `docs/phase-28/verification/desktop/quote_modal_1440.png`
- `docs/phase-28/verification/desktop/edge_quote_modal_1440.png`
- `docs/phase-28/verification/tablet/quote_modal_1024.png`
- `docs/phase-28/verification/mobile/quote_modal_390.png`
- `docs/phase-28/verification/mobile/contact_modal_390.png`
- `docs/phase-28/verification/forms/contact-validation-errors.png`
- `docs/phase-28/verification/forms/contact-review-desktop.png`
- `docs/phase-28/verification/forms/quote-form-desktop.png`
- `docs/phase-28/verification/forms/quote-review-desktop.png`
