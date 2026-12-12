# 09 — Responsive, Cross-Browser & Accessibility Integration

## 1. Complete 12-Viewport Sweep ([phase15-verification-report.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/regressions/phase15-verification-report.json))

| Viewport | `clientWidth` | `scrollWidth` | Settled `scrollHeight` | Horizontal Overflow |
| :--- | ---: | ---: | ---: | :--- |
| `1920 × 1080` | `1905` | `1905` | `15,003 px` | `None` |
| `1440 × 900` | `1425` | `1425` | `11,841 px` | `None` |
| `1280 × 800` | `1265` | `1265` | `10,547 px` | `None` |
| `1024 × 768` | `1009` | `1009` | `9,293 px` | `None` |
| `992 × 800` | `977` | `977` | `9,361 px` | `None` |
| `768 × 1024` | `753` | `753` | `11,142 px` | `None` |
| `767 × 844` | `767` | `767` | `14,392 px` | `None` |
| `430 × 932` | `430` | `430` | `12,702 px` | `None` |
| `390 × 844` | `390` | `390` | `11,924 px` | `None` |
| `375 × 812` | `375` | `375` | `11,545 px` | `None` |
| `320 × 568` | `320` | `320` | `9,732 px` | `None` |
| `568 × 320` | `568` | `568` | `11,616 px` | `None` |

## 2. Semantics, Toggle States & Zoom Verification

- **DOM Semantics:** Single `<h1>` (`h1Count: 1`), skip link `#main-content`, 37 structured headings (`h1–h3`), `12` cloned showcase slides properly marked `aria-hidden="true"`, and `0` decorative SVGs missing `aria-hidden="true"` (`decorativeMissingHidden: 0`) following our `MarqueeSection` refinement.
- **Toggle Consistency:** All three motion pause controls (`home-hero-playback`, `home-marquee-toggle`, `home-showcase-marquee-controls button`) expose verified `aria-pressed` states and preserve user pauses across overlays.
- **Emulated Zoom Scaling Matrix (`100%`, `125%`, `150%`, `200%`):** Effective widths `1440px`, `1152px`, `960px`, and `720px` recorded zero horizontal overflow (`scrollWidth === clientWidth`) with Footer email/navigation visible and reachable. Separate native Chrome UI Page Zoom (`100%–200%`) and `320px` enlarged-text verification remain documented cleanly in [Phase 14 native-zoom.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-14/verification/accessibility/native-zoom.json).
- **Reduced Motion Dynamically While Modal Open:** Toggling `prefers-reduced-motion: reduce` while `#global-contact` was open preserved lock ownership (`lockDuringPrefSwitch: true`) and allowed clean closure/restoration (`verification/accessibility/modal_reduced_motion_1440x900.png`).

## 3. Cross-Browser & Hardware Coverage Scope

- **Chrome (`chrome.exe`, Chromium headless CDP):** Full 12-viewport, 11-scenario, reduced-motion, and performance sweep passed with `0` console errors and `0` failed requests.
- **Microsoft Edge (`msedge.exe`, headless CDP):** Verified Desktop (`1425 === 1425`, `pinSpacer: true`, `servicesPathLen: 9819.1328125`, `heroVideoPlaying: true`, `#global-contact` native `<dialog>.open === true`) and Mobile (`390 === 390`, `mobileServicesPathLen: 3091.508`), with `0` console errors and `0` failed requests ([edge_1440x900_verified.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/desktop/edge_1440x900_verified.png)).
- **Firefox / Safari / Physical Devices / Screen Readers:** Firefox and macOS Safari are not installed on this Windows host, and physical Android/iOS hardware plus NVDA/VoiceOver assistive technology sessions remain unexecuted for Phase 16 hardware QA.
