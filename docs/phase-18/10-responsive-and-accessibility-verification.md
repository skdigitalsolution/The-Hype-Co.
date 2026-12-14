# 10 — Responsive 15-Viewport, Native Zoom & Accessibility Verification

## 1. All 15 Viewports Tested (`phase18-qa-report.json`)
Zero horizontal overflow (`scrollWidth === clientWidth`) across all `15` viewports:

| Viewport | `clientWidth` | `scrollWidth` | `scrollHeight` | `h1` Computed Size | Services | Overflow |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `1920 x 1080` | `1905` | `1905` | `12833` | `217.17px` | `8` | None |
| `1440 x 900` | `1425` | `1425` | `11037` | `162.45px` | `8` | None |
| `1280 x 800` | `1265` | `1265` | `10266` | `144.21px` | `8` | None |
| `1024 x 768` | `1009` | `1009` | `9576` | `115.03px` | `8` | None |
| `992 x 800` | `977` | `977` | `9488` | `111.38px` | `8` | None |
| `991 x 800` | `976` | `976` | `13289` | `111.26px` | `8` | None |
| `768 x 1024` | `753` | `753` | `12286` | `85.84px` | `8` | None |
| `767 x 844` | `767` | `767` | `12817` | `87.44px` | `8` | None |
| `480 x 844` | `480` | `480` | `12377` | `54.72px` | `8` | None |
| `479 x 844` | `479` | `479` | `12924` | `69.60px` | `8` | None |
| `430 x 932` | `430` | `430` | `13124` | `66.65px` | `8` | None |
| `390 x 844` | `390` | `390` | `12965` | `60.45px` | `8` | None |
| `375 x 812` | `375` | `375` | `12876` | `58.13px` | `8` | None |
| `320 x 568` | `320` | `320` | `13196` | `49.60px` | `8` | None |
| `568 x 320` | `568` | `568` | `12315` | `64.75px` | `8` | None |

## 2. Genuine Native Browser Zoom & Enlarged Text Check ([native-zoom-report.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-18/verification/accessibility/native-zoom-report.json))
Tested using Chrome `chrome://settings/appearance` `#zoomLevel` on all 3 completed routes (`/`, `/about`, `/services`):
- **`100%`, `125%`, `150%`, `200%` Native Zoom:** Measured `devicePixelRatio` changed `1.03 -> 1.29 -> 1.54 -> 2.06` (`visualViewport.scale: 1`), CSS viewport narrowed `1317px -> 1053px -> 878px -> 658px`, and **0 of 12 checks produced horizontal overflow** ([native_zoom_services_200.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-18/verification/accessibility/native_zoom_services_200.png)).
- **Simulated 200% Enlarged Base Font (`32px` root `font-size`) at `320px` Width:** Document horizontal `scrollWidth === 320 === clientWidth` (`overflow: false`) across `/`, `/about`, and `/services`; under extreme `32px` root + `320px` width combination, oversized long word `EXPERIENCES.` extends against `#main-content`'s `overflow-x-clip`, while scope capsules, paragraphs, and interactive buttons remain readable ([enlarged_text_services_320px.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-18/verification/accessibility/enlarged_text_services_320px.png)).

## 3. Accessibility & Reduced-Motion Telemetry
- `h1Count: 1`, `activeFooterCount: 1`, `decorativeMissingAriaHidden: 0`, `skipTargetOk: true`.
- Under `prefers-reduced-motion: reduce`: `h1Opacity === "1"`, `visibleFeatures === 8`, `videoCount === 0` ([reduced_motion_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-18/verification/accessibility/reduced_motion_1440x900.png)).
- Automated checks do not substitute for manual screen-reader (NVDA/VoiceOver) verification, which remains open.
