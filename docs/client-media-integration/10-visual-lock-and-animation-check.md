# Visual Lock, Responsive & Animation Verification

## 1. Permanent Design Lock Compliance (`docs/GLOBAL-DESIGN-LOCK.md`)

| Constraint | Status | Verification Evidence |
| --- | --- | --- |
| Main nav items (`Home`, `About`, `Services`, `Work` + `Let's Talk`) | Preserved | Confirmed across all 7 active routes & Edge |
| Transparent H emblem + `"The Hype Co."` lockup | Preserved | `brandLockup === "The Hype Co."` across all 7 routes & Edge (`qa-report.json`) |
| Document-lifecycle Preloader opening & zero SPA replay | Preserved | Confirmed via `[data-brand-stage="formation"]` on initial load and `brandIntro: null` during SPA navigation to `/services` |
| Editorial Home Hero & warm palette (`#FDF8F5`, `#FF5400`, `#F9E2E1`, `#000000`) | Preserved | Verified in `before/` & `after/` captures (`home-hero-desktop.png`, `about-purpose-and-process-desktop.png`) |
| Unbuilt pending routes (`SRV-05..08`, `/work`) | Preserved offline | Categorized media prepared only in `public/assets/client-media/` & `CLIENT_DOCUMENT_MEDIA_INVENTORY`; zero unapproved routes added |

## 2. All 7 Implemented Routes Verification (`1440×900`)

Every active route rendered cleanly with `h1Count === 1`, `footerCount === 1`, `overflow === false`, `brokenImgs === []`, `consoleErrors === []`, and `failedAssets === []`:
- `/` (`41` images, `2` active `<video>` streams ready)
- `/about` (`39` images)
- `/services` (`20` images)
- `/services/events-live-experiences` (`9` images, `1` active `<video>` stream ready)
- `/services/exhibitions-trade-shows-conferences` (`10` images)
- `/services/experiential-marketing-brand-activations` (`5` images)
- `/services/mice-corporate-travel` (`15` images)

## 3. 15-Viewport Responsive Sweep (`/about` & `/services`)

Tested programmatically across all 15 target viewports (`1920×1080`, `1440×900`, `1280×800`, `1024×768`, `992×800`, `991×800`, `768×1024`, `767×844`, `480×844`, `479×844`, `430×932`, `390×844`, `375×812`, `320×568`, `568×320`):
- **`/about`:** `0` horizontal overflows (`scrollWidth === clientWidth` on all 15 viewports).
- **`/services`:** `0` horizontal overflows (`scrollWidth === clientWidth` on all 15 viewports).

## 4. Microsoft Edge & Visual Comparison Checks

- **Microsoft Edge (`1440×900`, `/services` scrolled to `#service-srv-04`):** `overflow: false`, `h1Count: 1`, `footerCount: 1`, `brandText: "The Hype Co."` (`edge-srv04-desktop.png`).
- **FFmpeg Before vs After Comparisons (`docs/client-media-integration/verification/comparisons/`):**
  - `compare_about-purpose-and-process-desktop.png` (confirms swap from duplicate `PHOTO-STAGE-RIG` to `IMG-01`)
  - `compare_about-process-step4-desktop.png` (confirms swap from duplicate `PHOTO-CONF-HALL` to `VID-13` illuminated stage poster)
  - `compare_services-srv04-mice-desktop.png` & `compare_services-srv04-mice-mobile.png` (confirms removal of duplicate `IMG-01` fallback and clean `VID-03` gala poster/video presentation)
