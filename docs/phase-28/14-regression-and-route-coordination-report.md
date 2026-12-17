# 14 — Regression, Route Coordination & Performance Report

## 1. 12-Route Transition & Multi-Browser Stability

All `12` implemented application routes (`/`, `/about`, `/services`, `/work`, and `/services/events-live-experiences` through `/services/pr-media-engagement`) were cycled cleanly in headless Chromium (`cycles12RouteChrome`: 10 rapid cycles + remaining 2 routes) and Microsoft Edge (`cycles12RouteEdge`: 10 cycles):
- Every route maintained exactly `footerCount === 1`, zero horizontal overflow (`overflow: false`), and zero spurious `Preloader` re-triggers during client-side routing (`preloader: false`).
- Zero uncaught runtime exceptions (`consoleErrors: 0`) and zero failed local asset fetches (`failedAssets: 0`).
- `WorkLightbox` -> `ContactModal` coordination closed `#work-lightbox` cleanly prior to opening `#global-contact` (`lightboxStillOpen: false`, `contactOpen: true`, `selectedService: "SRV-01"`).

## 2. Production Bundle & Synthetic Local Performance Metrics

Measured after `npm run build` (`vite v8.4.2`, 265 modules transformed) and local Chromium cold load (`vite preview` on `127.0.0.1:4195`):

| Metric | Observed Value |
| :--- | :--- |
| Main Entry JS (`dist/assets/index-HwzHYU0D.js`) | `153.77 kB` raw (`43.87 kB` gzip) |
| Main Entry CSS (`dist/assets/index--2CTgSW8.css`) | `75.61 kB` raw (`15.21 kB` gzip) |
| Lazy Vendor Chunks (`vendor-react`, `vendor-gsap`, `vendor-lenis`) | `306.04 kB`, `158.47 kB`, `22.16 kB` raw |
| Homepage DOMContentLoaded / Load (local loopback) | `66 ms` / `67 ms` |
| Homepage FCP (local loopback) | `196 ms` (`20` resources, `2,266 KB` transferred) |
| `ContactModal` Open Animation Completion | `762 ms` |
| Mode Switch (`Contact Us` -> `Get a Quote`) DOM Render | `51 ms` (`6` quote controls rendered) |

*(Note: Loopback timings measure synthetic local preview responsiveness and are not real-user cellular field Core Web Vitals.)*

## 3. Preserved Known Status From Prior Phases

- **Phase 25 (`Digital & Integrated Communication`):** Status remains **Partially Completed** pending client confirmation, additional media, and previously noted verification gaps (`docs/phase-26/16-all-eight-services-readiness-matrix.md`).
- **Phase 27 (`/work` Portfolio):** Status remains **Blocked on genuine client portfolio content**, client attribution, and publication permissions (`docs/phase-27/15-phase-27-completion-report.md`).
