# Phase 21 — Responsive & Accessibility Verification

## 1. 15-Viewport Geometry (`/services/experiential-marketing-brand-activations`)
| Viewport | `clientWidth` | `scrollWidth` | Scroll Height | `h1` Font Size | Overflow | Parent `Services` Active | `videoCount` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `1920×1080` | `1905` | `1905` | `10052` | `217.17px` | `false` | `true` | `0` |
| `1440×900` | `1425` | `1425` | `8699` | `162.45px` | `false` | `true` | `0` |
| `1280×800` | `1265` | `1265` | `8057` | `144.21px` | `false` | `true` | `0` |
| `1024×768` | `1009` | `1009` | `7591` | `115.026px` | `false` | `true` | `0` |
| `992×800` | `977` | `977` | `8004` | `111.378px` | `false` | `true` | `0` |
| `991×800` | `976` | `976` | `8758` | `111.264px` | `false` | `true` | `0` |
| `768×1024` | `753` | `753` | `8626` | `85.842px` | `false` | `true` | `0` |
| `767×844` | `767` | `767` | `9986` | `87.438px` | `false` | `true` | `0` |
| `480×844` | `480` | `480` | `10077` | `54.72px` | `false` | `true` | `0` |
| `479×844` | `479` | `479` | `10440` | `69.6px` | `false` | `true` | `0` |
| `430×932` | `430` | `430` | `10724` | `66.65px` | `false` | `true` | `0` |
| `390×844` | `390` | `390` | `10869` | `60.45px` | `false` | `true` | `0` |
| `375×812` | `375` | `375` | `10875` | `58.125px` | `false` | `true` | `0` |
| `320×568` | `320` | `320` | `11307` | `49.6px` | `false` | `true` | `0` |
| `568×320` | `568` | `568` | `9683` | `64.752px` | `false` | `true` | `0` |

## 2. 24 Chrome Native Zoom Combinations & 32px Font Enlargement
Verified directly via `chrome://settings/appearance` `#zoomLevel` (`native-zoom-report.json`):
- **24 route-and-zoom checks** (`100%`, `125%`, `150%`, `200%`; `innerWidth: 1331px -> 665px`, `dpr: 1.03 -> 2.06`) across `/`, `/about`, `/services`, `/services/events-live-experiences`, `/services/exhibitions-trade-shows-conferences`, `/services/experiential-marketing-brand-activations`: **`0` horizontal overflows (`zoomOverflow: 0`)**.
- **4 enlarged root-font checks** (`32px` at `320×568`) across `/services` and all 3 implemented service detail pages: **`0` overflows (`enlargedOverflow: 0`)**.

## 3. Reduced Motion & Semantic Controls
- Under emulated `prefers-reduced-motion: reduce`: `h1Opacity: "1"`, `h1Count: 1`, `footerCount: 1`, `skipTargetOk: true`, `defaultStagePill: "Stage 05 of 05"`, `nonDecorativeNonImgSvgCount: 1`.
- Captures: `docs/phase-21/verification/accessibility/reduced_motion_experiential_1440x900.png` and `native_zoom_experiential_200.png`.
