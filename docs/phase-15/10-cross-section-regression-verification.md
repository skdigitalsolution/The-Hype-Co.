# 10 — Cross-Section Stress & Regression Verification

Verified across `http://127.0.0.1:4178/` (preview) and `http://127.0.0.1:5178/` (dev parity) in [phase15-verification-report.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/regressions/phase15-verification-report.json).

## 1. Combined Scenario Matrix (`Scenarios A–K`)

| Scenario | Verified Test Action | Observed Result |
| :--- | :--- | :--- |
| **A** | Cold visit → Hero → Marquee → About → Showcase → Services → Execution → FAQ → Footer + Overlay Video check | All 9 components rendered; `vidHeroTop: true`, `vidAtFooter` `[paused: true, paused: true]`, **`vidDuringModal` `[paused: true, paused: true]`**, `vidAfterModalClose: true` |
| **B** | Full roundtrip downward & upward scrolling (`1440×900`) | Captured cleanly across 62 frames (`after_desktop_scroll_roundtrip_1440x900.mp4`); `0` console errors |
| **C** | Open Contact Modal during mid-pinned About (`scrollY = 1721`) → Close → continue | `scrollAfter: 1721`, **`deltaPx: 0`** |
| **D** | Mobile (`390×844`, `scrollY = 3000`) Drawer → Let's Talk inside drawer → Modal → Close | **`scrollBefore: 3000 === scrollAfter: 3000`**, `lockMaintained: true`, focus returned to `.hype-mobile-toggle` |
| **E** | Desktop ↔ Tablet ↔ Mobile resize (`1920 → 320px`) while Showcase & Services mounted | Zero overflow (`scrollWidth === clientWidth` across all 12 widths); Services path switched cleanly at `< 768px` |
| **F** | FAQ Q1 → Q8 toggle → check Footer position & Contact activation | Footer position recalculated dynamically (`10907 → 10909`) cleanly without clipping |
| **G** | Execution card advance (`cycle(1)`) → navigate away (`/about`) mid-flight → Back | Clean animation teardown & `returnedCleanly: true` |
| **H** | Block `*.mp4` video network requests via CDP `Fetch.failRequest` → verify posters | `heroPosterComplete: true` (image naturalWidth > 0), `heroVideoRemovedOrPaused: true` |
| **I** | Toggle `prefers-reduced-motion: reduce` while `#global-contact` open | Scroll lock maintained (`lockDuringPrefSwitch: true`); safe modal closure preserved |
| **J** | `10` consecutive `/ ↔ /about` route cycles | `cycles: 10`, preloader did not replay (`preloaderVisible: false`), `h1Count: 1`, Footer present, `0` console errors |
| **K** | User-pause Hero video, Curved Marquee & Showcase reel → open & close ContactModal | All 3 user pauses preserved (`heroPaused: true`, `heroBtnPressed: 'true'`, `marqueePressed: 'true'`, `showcasePressed: 'true'`) |

## 2. Production vs Development Server Parity

- Dev server (`127.0.0.1:5178`) matched preview (`1425 === 1425`, `scrollHeight1440: 11841`, all 8 homepage sections present) with `0` application console errors and `0` unexpected failed requests across the suite.
