# Phase 20 — Responsive & Accessibility Verification

## 1. 15-Viewport Geometry & Navigation Matrix (`/services/exhibitions-trade-shows-conferences`)
| Viewport | `clientWidth` | `scrollWidth` | Scroll Height | `h1` Font Size | Overflow | Parent `Services` Active | `videoCount` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `1920×1080` | `1905` | `1905` | `10126` | `217.17px` | `false` | `true` | `0` |
| `1440×900` | `1425` | `1425` | `8738` | `162.45px` | `false` | `true` | `0` |
| `1280×800` | `1265` | `1265` | `8080` | `144.21px` | `false` | `true` | `0` |
| `1024×768` | `1009` | `1009` | `7607` | `115.026px` | `false` | `true` | `0` |
| `992×800` | `977` | `977` | `7978` | `111.378px` | `false` | `true` | `0` |
| `991×800` | `976` | `976` | `8784` | `111.264px` | `false` | `true` | `0` |
| `768×1024` | `753` | `753` | `8665` | `85.842px` | `false` | `true` | `0` |
| `767×844` | `767` | `767` | `10081` | `87.438px` | `false` | `true` | `0` |
| `480×844` | `480` | `480` | `10350` | `54.72px` | `false` | `true` | `0` |
| `479×844` | `479` | `479` | `10686` | `69.6px` | `false` | `true` | `0` |
| `430×932` | `430` | `430` | `11105` | `66.65px` | `false` | `true` | `0` |
| `390×844` | `390` | `390` | `11021` | `60.45px` | `false` | `true` | `0` |
| `375×812` | `375` | `375` | `11027` | `58.125px` | `false` | `true` | `0` |
| `320×568` | `320` | `320` | `11704` | `49.6px` | `false` | `true` | `0` |
| `568×320` | `568` | `568` | `9947` | `64.752px` | `false` | `true` | `0` |

## 2. Genuine Chrome Native Zoom (`100%–200%`) & `32px` Enlarged Font Test
Tested directly via `chrome://settings/appearance` `#zoomLevel` (`native-zoom-report.json`):
- **20 zoom checks** across `/`, `/about`, `/services`, `/services/events-live-experiences`, `/services/exhibitions-trade-shows-conferences` (`100%`, `125%`, `150%`, `200%`; `innerWidth` `1331px -> 665px`, `dpr` `1.03 -> 2.06`): `0` horizontal overflows (`zoomOverflow: 0`).
- **3 enlarged-font checks** at `320×568` (`document.documentElement.style.fontSize = '32px'`) across `/services`, `/services/events-live-experiences`, `/services/exhibitions-trade-shows-conferences`: `0` overflows (`enlargedOverflow: 0`).

## 3. Reduced Motion & Structural Semantics
- Verified under emulated `prefers-reduced-motion: reduce`: `h1Opacity: "1"`, `h1Count: 1`, `footerCount: 1`, `skipTargetOk: true`, `stage6VisibleLayers: 6`.
- Visual proof saved at `docs/phase-20/verification/accessibility/reduced_motion_exhibitions_1440x900.png` and `native_zoom_exhibitions_200.png`.
- After adding `aria-hidden="true"` to all 6 `ExhibitionCategoryEmblem` inline SVGs, non-`aria-hidden` non-`role="img"` SVGs measured `1`.
