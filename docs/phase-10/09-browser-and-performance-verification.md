# 09 — Browser, Regression & Performance Verification

## 1. Quality & Build Results (`npm run build`)
Latest production build (`vite v8.4.2`, `157 modules`, `1.11s`):

| Bundle | Phase 09 Baseline | Phase 10 Build | Delta |
| :--- | ---: | ---: | :--- |
| Application JS (`index-*.js`) | `40,824 B` | `57,920 B` (`16.75 kB` gzip) | `+17,096 B` raw (Showcase marquee, grid, cards, data) |
| Application CSS (`index-*.css`) | `39,340 B` | `43,940 B` (`9.43 kB` gzip) | `+4,600 B` raw |
| Vendor Chunks (`React`, `GSAP`, `Lenis`, runtime) | `487,266 B` | `487,260 B` (`166.10 kB` gzip) | `0 B` (zero new dependencies) |

- `npm run format`, `npm run typecheck`, `npm run lint`, and `npm run format:check` all passed with zero warnings/errors.

## 2. Network & Media Telemetry (`http://localhost:4175/`, `1440×900`)
- **Initial Entry (`y = 0`, cache cleared):** `14` localhost requests, `2,788,606` encoded bytes (`2,318,579` transfer bytes, `hero-desktop-720p.mp4` = `2,314,379 B`), `0` showcase videos (`dj-stage-720p`, `festival-audience-720p`, `cultural-night-event-720p`) fetched, `0` hover posters fetched.
- **Lazy Video Behaviour:** `dj-stage-720p.mp4` (`1.66 MiB`) streamed upon scrolling into marquee (`paused: false`) -> paused immediately (`paused: true`) when scrolling into cards grid; `cultural-night-event-720p.mp4` loaded lazily when Card 03 entered view.
- **Error Fallback:** Simulated `error` event unmounted `<video>` cleanly (`videoStillMounted: false`, `posterStillVisible: true`, `uncaughtError: null`).

## 3. Live Chrome Interactive & Responsive Summary
- **49.02s Marquee Loop Check (`1440×900`):** Continuous `translateX` wrap (`-1221.29px -> -582.95px -> -2230.17px`) across `49,017ms`, visible center proximity wave (`scale(0.953)` center -> `scale(1)` edges), clean upward reversal (`-685.6px -> -386.0px`), and `"Pause showcase reel"` toggle verified.
- **3D Card & Brush Hover Check:** Pre-trigger (`inset(42.5%)`, `36px`, `scale(1.45)`), mid-transition (`inset(19.75% 0% 0%)`, `scale(1.2091)`), settled (`scale(1)`), scroll-up reversal, and 3× rapid Card 01 hover/leave cycles verified clean (`0` stuck masks).
- **All 11 Viewports Verified (`0` Console Errors, `0` GSAP Warnings):** Desktop `1920×1080`, `1440×900`, `1280×800`, `1024×768`; Tablet `992×800`, `768×1024`; Mobile `767`/`766×844` (note Windows 1.03 DPI scaled `767` slightly above `767px` CSS breakpoint; `766×844` triggered `max-width: 767px` cleanly), `430×932`, `390×844` (including drawer `Escape` scroll preservation), `375×812`, `320×568` (`scrollWidth: 320 === innerWidth: 320`).
- **Regressions & Dev Server (`http://localhost:5177/`):** Verified Hero, Curved Marquee, Pinned About (`2025px` spacer -> exact Showcase seam with zero overlap), `/about` -> Browser Back route cleanup, and full dev-server parity with `0` errors.

## 4. Motion Recordings & Captures
- [showcase-marquee-and-320px.mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/animations/showcase-marquee-and-320px.mp4)
- [showcase-3d-cards-scroll.mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/animations/showcase-3d-cards-scroll.mp4)
- [showcase-dev-parity.mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/animations/showcase-dev-parity.mp4)
