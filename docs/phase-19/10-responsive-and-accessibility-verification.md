# 10 — Responsive 15-Viewport, Native Zoom & Accessibility Verification

## 1. All 15 Viewports Tested (`phase19-qa-report.json`)
Zero horizontal overflow (`scrollWidth === clientWidth`) across all `15` tested viewports, with `h1Count === 1`, `footerCount === 1`, and `parentNavActive === true` on every desktop/tablet check:

| Viewport | `clientWidth` | `scrollWidth` | `scrollHeight` | `h1` Font Size | Overflow |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `1920 x 1080` | `1905` | `1905` | `10999` | `217.17px` | None |
| `1440 x 900` | `1425` | `1425` | `9944` | `162.45px` | None |
| `1280 x 800` | `1265` | `1265` | `9248` | `144.21px` | None |
| `1024 x 768` | `1009` | `1009` | `8535` | `115.03px` | None |
| `992 x 800` | `977` | `977` | `8510` | `111.38px` | None |
| `991 x 800` | `976` | `976` | `9040` | `111.26px` | None |
| `768 x 1024` | `753` | `753` | `8675` | `85.84px` | None |
| `767 x 844` | `767` | `767` | `10565` | `87.44px` | None |
| `480 x 844` | `480` | `480` | `10188` | `54.72px` | None |
| `479 x 844` | `479` | `479` | `10556` | `69.60px` | None |
| `430 x 932` | `430` | `430` | `10682` | `66.65px` | None |
| `390 x 844` | `390` | `390` | `10591` | `60.45px` | None |
| `375 x 812` | `375` | `375` | `10583` | `58.13px` | None |
| `320 x 568` | `320` | `320` | `11000` | `49.60px` | None |
| `568 x 320` | `568` | `568` | `10030` | `64.75px` | None |

## 2. Genuine Native Browser Zoom & Reduced-Motion Checks ([native-zoom-report.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-19/verification/accessibility/native-zoom-report.json))
- **Native Chrome Zoom (`100%`, `125%`, `150%`, `200%` -> DPR `1.03..2.06`):** `16 / 16` checks across `/`, `/about`, `/services`, and `/services/events-live-experiences` produced **`0` horizontal overflow**.
- **Enlarged `32px` Base Font at `320px` Width:** `/services` and `/services/events-live-experiences` produced `0` document overflow (`scrollWidth === 320 === clientWidth`).
- **Reduced Motion:** Verified live ([reduced_motion_events_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-19/verification/accessibility/reduced_motion_events_1440x900.png)) — `h1Opacity === "1"`, `videoCount === 0`, `decorativeMissingAriaHidden === 0`, `skipTargetOk === true`. Live NVDA/VoiceOver audio audit remains open for human QA.
