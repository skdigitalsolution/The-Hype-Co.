# 09 — Browser, Motion & Build Verification

## 1. Automated Code & Bundle Checks (Post-Final Edit)

| Check | Command | Outcome | Notes |
| :--- | :--- | :--- | :--- |
| Formatting | `npm run format:check` | **Passed** | All matched files pass Prettier |
| TypeScript | `npm run typecheck` | **Passed** | `tsc -b --pretty false` exit code `0` |
| ESLint | `npm run lint` | **Passed** | `eslint .` exit code `0` (`0` errors/warnings) |
| Production Build | `npm run build` | **Passed** | `dist/index.html` (`1.42 kB`), `index-wYzUAtKz.css` (`49.57 kB` / `10.45 kB` gzip), `index-CuAU1CCD.js` (`74.20 kB` / `21.35 kB` gzip) |

*Note: Bundle delta vs Phase 10 (`43.94 kB` CSS, `57.92 kB` JS): `+5.63 kB` CSS (`+1.02 kB` gzip) and `+16.28 kB` JS (`+4.60 kB` gzip).*

## 2. Live Browser Verification (`http://localhost:4175/` & `http://localhost:5177/`)

- **Preview (`http://localhost:4175/`, fresh cache-bypassed reload):** `0` app console errors/warnings, `0` failed asset/network requests (`status >= 400`) across `29` requests (`200`/`206`). *(1 unrelated `TypeError` observed from an installed browser extension, matching JS-less tabs.)*
- **Dev (`http://localhost:5177/`):** `0` app console errors/warnings, `0` failed network requests across `101` requests (`200`/`304`/`206`), confirming dev-vs-preview visual parity at desktop & mobile.
- **Scroll Progression & Reverse Scroll (`1440x900`):** Verified `~0%` entry, `~13%`, `~28%` (Loop #1), `~55%` (Nodes 3–5 clear of strokes), `~78%` (Loop #2), `100%` completion right to the bottom-left exit tip, pointer hover capsule inversion, fast jump scroll settle, and upward reverse scroll hysteresis.
- **Mobile & Tablet Verification:** Confirmed `768px` stays Desktop Loop while `767px` switches cleanly with the header to the simplified S-wave; verified `430x932`, `390x844`, `375x812`, and `320x568` with crisp horizontal pills (Node 4 measured `239.99px x 24.01px` at `390px` and `205.04px x 38.41px` at `320px`) and zero clipping.
- **Regressions & Lifecycle:** Hero, Curved Marquee, Pinned About, ShowcaseSection, mobile drawer scroll preservation, `/about -> /` route cleanup, and `prefers-reduced-motion: reduce` all verified cleanly.
- **Tooling Caveat:** Chrome DevTools MCP `evaluate_script` timed out waiting for permission (`60s`), so per-frame JS telemetry (`SVGPathElement.getTotalLength()`, DOM `ScrollTrigger.getAll()` arrays) was not pulled via injected page scripts; path lengths (`9819` desktop, `3091` mobile) were integrated analytically and verified visually alongside Chrome DevTools computed styles and layout measurements.
