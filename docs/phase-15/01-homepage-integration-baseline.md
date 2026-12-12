# 01 — Homepage Integration Baseline

Pre-refinement baseline evidence was captured before modifying any `src/` files on production preview `http://127.0.0.1:4177/` using headless Chromium CDP and recorded in [baseline-report.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/baseline-report.json).

## 1. Baseline Section Proportions (`1440 × 900`)

Total document height at `1440 × 900`: **`11,841 px`** (`scrollWidth: 1425 === clientWidth: 1425`).

| Section / Element | Selector | Top (`px`) | Height (`px`) |
| :--- | :--- | ---: | ---: |
| Global Header | `header` | `0` | `74` |
| Hero Section | `.home-hero` | `0` | `912` |
| Curved Marquee | `.home-marquee` | `876` | `395` |
| Pinned About Stage | `.home-about` | `1,271` | `2,133` |
| Showcase Section | `#home-showcase` | `3,404` | `2,590` |
| Animated Services Path | `#home-services` | `5,994` | `2,524` |
| Execution Principles | `#home-execution` | `8,518` | `1,348` |
| Chat-Style FAQ | `#home-faq` | `9,866` | `1,041` |
| Full-Screen Orange Footer | `.site-footer` | `10,907` | `900` |

## 2. Baseline Responsive Heights (7 Viewports)

| Viewport | `clientWidth` | `scrollWidth` | `scrollHeight` | Capture |
| :--- | ---: | ---: | ---: | :--- |
| `1920 × 1080` | `1905` | `1905` | `15,003 px` | [1920x1080](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/fullpage/1920x1080_fullpage.png) |
| `1440 × 900` | `1425` | `1425` | `11,841 px` | [1440x900](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/fullpage/1440x900_fullpage.png) |
| `1280 × 800` | `1265` | `1265` | `10,547 px` | [1280x800](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/fullpage/1280x800_fullpage.png) |
| `768 × 1024` | `753` | `753` | `11,142 px` | [768x1024](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/fullpage/768x1024_fullpage.png) |
| `390 × 844` | `390` | `390` | `11,924 px` | [390x844](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/fullpage/390x844_fullpage.png) |
| `375 × 812` | `375` | `375` | `11,545 px` | [375x812](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/fullpage/375x812_fullpage.png) |
| `320 × 568` | `320` | `320` | `9,732 px` | [320x568](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/fullpage/320x568_fullpage.png) |

## 3. Initial Network, Telemetry & Gap Identified

- Initial requests: `16` (`2,810,029` encoded bytes: `4` WOFF2 fonts, `5` JS chunks, `1` CSS, `3` WebP images, `1` document, `1` preloader/favicon request, `1` Hero 720p MP4). Zero failed requests (`0`), zero console logs (`0`), baseline FCP `744 ms`, LCP `796 ms`, CLS `0.00041`.
- **Gap Detected:** `hero-desktop-720p.mp4` remained unpaused (`paused: false`) while full-screen `ContactModal` covered the viewport, and `HeroMedia` lacked explicit offscreen / overlay / document-visibility gating separated from manual user pause state. Roundtrip scroll videos ([desktop mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/desktop_scroll_roundtrip_1440x900.mp4), [mobile mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/mobile_scroll_roundtrip_390x844.mp4)) were also archived before refinement.
