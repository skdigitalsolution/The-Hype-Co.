# 03 — Cross-Browser & Device Testing Record

## 1. Automated & Live-Engine Verification Completed
| Browser / Engine | Viewports Tested | Key Measured Checks | Console / Network Errors |
| :--- | :--- | :--- | :---: |
| **Google Chrome** (Chromium via Playwright) | All `15` viewports (`1920x1080` down to `320x568` & `568x320`), plus `5x` Desktop `1440x900` & `5x` Mobile `390x844` isolated performance runs | Zero overflow across all `15` viewports, interactive FAQ (`expanded=true`), Execution (`Creativity, principle 1 / 5` after 5 clicks), Contact Modal validation (`4` empty errors) + `mailto:` draft + persistent draft, `/about` fallback (`Return to Homepage`), roundtrip MP4 recordings (`1440x900`, `390x844`) | `0` console errors / `0` failed requests |
| **Microsoft Edge** (System `msedge.exe` channel via Playwright) | `1440x900` Desktop & `390x844` Mobile | `scrollWidth === clientWidth` (`1425` desktop, `390` mobile), Services SVG lengths verified (`9819.13` desktop / `3091.51` mobile), `h1Count === 1`, title rendered without `&amp;` artifact, screenshot captured ([edge_final_390x844.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-16/verification/desktop/edge_final_390x844.png)) | `0` console errors / `0` failed requests |

## 2. Environments Unavailable on Current Windows Host (Unverified)
The following browsers, OS hardware, and assistive technologies are not installed in this Windows automation environment and were **not** executed:
- **Mozilla Firefox** (desktop engine verification pending external QA)
- **Apple Safari** (macOS / iOS WebKit native momentum scroll & SVG rendering pending external QA)
- **Physical iOS / Android Hardware** (low-power cellular autoplay policy, iOS safe-area insets, dynamic viewport keyboard behavior pending external QA)
- **Live Screen Readers** (**NVDA / JAWS** on Windows, **VoiceOver** on macOS/iOS) — automated DOM accessibility checks verified structure, landmarks, `aria-hidden` decoratives, and focus/labels, but audible screen-reader narration remains pending manual human verification.

## 3. Recommended Pre-Release Manual Device Checklist
1. Open the production build on **Safari (macOS & iOS)** and confirm `ServicesSection` DrawSVG scroll path rendering, `HeroMedia` poster/video transition, and `ContactModal` keyboard input height when iOS virtual keyboard opens.
2. Verify **Firefox (Windows/macOS)** smooth scrolling handoff between `Lenis` and `ScrollTrigger` pinning in `AboutSection`.
3. Test full keyboard navigation (`Tab`, `Shift+Tab`, `Escape`, `Enter`) with **NVDA** (Windows/Chrome) and **VoiceOver** (macOS/Safari).
