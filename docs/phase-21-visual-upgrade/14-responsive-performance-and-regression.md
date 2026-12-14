# Phase 21.1 — Responsive, Performance, Cross-Browser & Regression Verification

## 1. Test Environment & Tooling
- **Preview Server:** `npx vite preview --port 4179 --strictPort --host 127.0.0.1` (`http://127.0.0.1:4179`)
- **Dev Parity Server:** `npx vite --port 5179 --strictPort --host 127.0.0.1 --bypass-lock` (`http://127.0.0.1:5179`)
- **Browsers Tested:** Chromium (`chromium-1255`) and Microsoft Edge (`msedge.exe`), orchestrated via DevTools Protocol (`scratch/phase21-1-qa.mjs`, `scratch/verify-home-and-images.mjs`).
- **Build Artifact Sizes (`npm run build`, Vite 8.4.2):**
  - `dist/assets/index-CAML_tLn.js`: `108.23 kB` (`32.46 kB` gzip)
  - `dist/assets/index-iYju46P1.css`: `65.41 kB` (`13.58 kB` gzip)
  - Lazy route CSS/JS bundles clean (`AboutPage` `13.17 kB`, `ServicesPage` `25.19 kB`, `EventsLiveExperiencesPage` `10.05 kB`, `ExhibitionsTradeShowsPage` `20.78 kB`, `ExperientialMarketingPage` `21.28 kB`).

---

## 2. Route, Overflow & Image Integrity Audits (All 6 Implemented Routes)

Verified at `1440×900` (desktop) and `390×844` (mobile) with zero console errors (`0`) and zero failed local requests (`0`):

| Route | Title | Desktop `h1` / `footer` | `overflow1440` | `overflow390` | Image Audit Summary |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` (`Home`) | `The Hype Co. \| Events, Exhibitions & Experiences` | `1` / `1` | `false` | `false` | `41` `<img>` tags (`zeroWidthImgs: 3` strictly inside offscreen right-edge horizontal marquee clones `photo-press-briefing-768w.webp` before horizontal rotation; zero HTTP failures). |
| `/about` (`About`) | `About Us \| The Hype Co.` | `1` / `1` | `false` | `false` | `33` `<img>` tags: **all `33` decoded non-zero width (`zeroWidthImgs: 0`)**; `8` offscreen horizontal gallery clones deferred by `loading="lazy"` until marquee scroll. |
| `/services` (`Services`) | `Event & Exhibition Services \| The Hype Co.` | `1` / `1` | `false` | `false` | `20` `<img>` tags, `brokenImgCount: 0`. |
| `/services/events-live-experiences` (`SRV-01`) | `Events & Live Experiences \| The Hype Co.` | `1` / `1` | `false` | `false` | `9` `<img>` tags, `brokenImgCount: 0`. |
| `/services/exhibitions-trade-shows-conferences` (`SRV-02`) | `Exhibitions, Trade Shows & Conferences \| The Hype Co.` | `1` / `1` | `false` | `false` | `10` `<img>` tags, `brokenImgCount: 0`. |
| `/services/experiential-marketing-brand-activations` (`SRV-03`) | `Experiential Marketing & Brand Activations \| The Hype Co.` | `1` / `1` | `false` | `false` | `5` `<img>` tags, `brokenImgCount: 0`. |

---

## 3. 15-Viewport Responsive Sweep (`1920×1080` to `320×568` & `568×320`)

Tested viewports: `1920×1080`, `1440×900`, `1366×768`, `1280×800`, `1024×768`, `900×1200`, `768×1024`, `640×960`, `480×800`, `414×896`, `390×844`, `375×812`, `360×800`, `320×568`, `568×320`.
- `/` Homepage: **15/15 viewports passed with `0` horizontal overflows**.
- `/services/exhibitions-trade-shows-conferences` (`SRV-02`): **15/15 viewports passed with `0` horizontal overflows**.

---

## 4. Interactive Verification & Cross-Route Lifecycle

- **Homepage Execution Deck (`.execution-hit-area`):** Click reliably advances deck state (`"Creativity, principle 1 / 5"` -> `"Quality, principle 2 / 5"`).
- **About Audience Dialog (`#audience-dialog-title`):** Opens cleanly (`open: true`, `"Companies"`) displaying decoded high-resolution photography (`imgWidth: 380` modal fit).
- **Exhibitions `FROM PLAN TO PAVILION.` (`SRV-02`):**
  - Stage `02` click sets `aria-selected="true"`, reveals `2` progressive pips (`.exhib-layer-pip.is-visible`), and activates aligned steel wireframe overlay (`wireframeActive: true`).
  - Stage `06` click sets `aria-selected="true"`, reveals `6` progressive pips, and displays `exhibitions-pavilion-hero-3d-1280w.webp`.
- **Experiential Journey (`SRV-03`):** Stage `03` click sets `aria-selected="true"`, updates pill to `"Stage 03 of 05"`, displays circular 3D hub medallion (`/assets/visual-upgrade/3d/experiential-hero-3d-768w.webp`), and CTAs preselect `SRV-03` in `#global-contact`.
- **10-Cycle Full 6-Route Navigation Test:** All 10 loops (`60` sequential route navigations) passed with `overflow: false`, exactly `1` `footer.site-footer`, `0` console errors, and `0` failed local requests.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Checked `/`, `/about`, `/services`, and `SRV-02`; all `4` routes rendered `overflow: false` with `h1` computed opacity `1`.
- **Microsoft Edge (`1440×900` & `390×844`):** Verified `/` and `SRV-02`; `0` desktop overflows, `0` mobile overflows, `0` console errors. *(Note: initial Edge & Vite dev checks executed at `y=0`, so un-scrolled `loading="lazy"` tags below the fold remain deferred prior to scroll as expected.)*
- **Browser Native Zoom Limitation Disclosure:** Automated `chrome://settings/appearance #zoomLevel` shadow-DOM script selection in Chromium `1255` left `devicePixelRatio` at `1.03` (`100%–200%`), so true OS-level browser zoom scaling requires manual verification in an interactive desktop browser session. Responsive viewport layout from `1920px` down to `320px` CSS width passed with `0` overflows.

---

## 5. Cold Uncached Performance Benchmark (`5×5` Medians, Loopback Preview)

| Target Benchmark (`5` cold uncached loads each) | Median FCP | Median LCP | Median CLS | Median TTFB | Median TBT Proxy | Median Requests | Median Transfer |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`/` Home Desktop (`1440×900`)** | `248 ms` | `248 ms` | `0.000037` | `3.1 ms` | `60 ms` | `15` | `2,814,231 B` |
| **`/` Home Mobile (`390×844`)** | `208 ms` | `208 ms` | `0` | `3.2 ms` | `26 ms` | `17` | `2,862,823 B` |
| **`SRV-02` Exhibitions Desktop (`1440×900`)** | `108 ms` | `324 ms` | `0` | `3.0 ms` | `81 ms` | `18` | `506,214 B` |
| **`SRV-02` Exhibitions Mobile (`390×844`)** | `96 ms` | `232 ms` | `0` | `3.2 ms` | `27 ms` | `18` | `453,796 B` |

- **Motion Captures:** Saved roundtrip H.264 `.mp4` verification recordings inside `docs/phase-21-visual-upgrade/verification/motion/` (`home_upgraded_1440x900.mp4` — `1,670,919 B`, `exhibitions_upgraded_1440x900.mp4` — `1,350,435 B`).
- **Visual Comparisons:** Before-vs-after `ffmpeg` comparison boards saved inside `docs/phase-21-visual-upgrade/verification/comparisons/`.
