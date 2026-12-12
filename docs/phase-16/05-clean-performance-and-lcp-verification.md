# 05 — Clean Isolated Performance & LCP Verification

Phase 15's synthetic telemetry had shown host CPU contention from stressed browser recording sessions (`[7080, 1044, 5464] ms` desktop LCP). In Phase 16, clean media-scoped hero poster `<link rel="preload" as="image">` tags (`(min-width: 768px)` -> `hero-desktop-poster.webp`, `(max-width: 767px)` -> `hero-mobile-poster.webp`) were added to `index.html`, and `fetchPriority="high"` was added to `src/pages/home/HeroMedia.tsx`.

## Isolated `5x Desktop + 5x Mobile` Telemetry (`cacheDisabled: true`, `http://127.0.0.1:4179/`)

Raw telemetry file: [clean-performance-5x5.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-16/verification/performance/clean-performance-5x5.json).

### Desktop (`1440 x 900`, `5` sequential cold runs)
- **LCP (ms):** `[1100, 828, 1068, 840, 1072]` -> **Median: `1068 ms`** (`<= 2500 ms` Good target)
- **FCP (ms):** `[1100, 828, 1068, 840, 1072]` -> **Median: `1068 ms`**
- **CLS:** `[0.000037, 0.000037, 0.000037, 0.000037, 0.000037]` -> **Median: `0.000037`** (`<= 0.1` Good target)
- **TTFB (ms):** `[4.6, 5.2, 5.0, 5.0, 4.9]` -> **Median: `5 ms`**
- **TBT Proxy (`longTask >= 50ms`, ms):** `[382, 146, 176, 232, 171]` -> **Median: `176 ms`**
- **Transfer & Requests:** `16` requests / `2,812,452` bytes per run; `0` failed requests; `0` console errors
- **LCP Element:** `img.home-hero-media-image` on **`5 / 5` runs**

### Mobile (`390 x 844`, `5` sequential cold runs)
- **LCP (ms):** `[712, 632, 700, 844, 712]` -> **Median: `712 ms`** (`<= 2500 ms` Good target)
- **FCP (ms):** `[712, 632, 700, 844, 712]` -> **Median: `712 ms`**
- **CLS:** `[0.000248, 0.000248, 0, 0.000248, 0.000248]` -> **Median: `0.000248`**
- **TTFB (ms):** `[3.0, 3.0, 3.3, 3.3, 2.5]` -> **Median: `3 ms`**
- **TBT Proxy (ms):** `[166, 155, 144, 207, 148]` -> **Median: `155 ms`**
- **Transfer & Requests:** `18` requests (`2,861,044` bytes on 4 runs; `553,915` bytes on run 3 before background video completion) -> `0` failed requests; `0` console errors
- **LCP Element:** `img.home-hero-media-image` on **`5 / 5` runs**

## Lighthouse CLI Disclosure
Standalone `lighthouse` CLI is not installed in this environment (`npx --no-install lighthouse --version` unavailable). Synthetic desktop/mobile Core Web Vitals proxies above (`PerformanceObserver`) verify sub-1.1s local LCP and near-zero CLS; running Chrome DevTools Lighthouse on the deployed HTTPS staging URL with real network throttling is recommended prior to go-live ([lighthouse note](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-16/verification/lighthouse/README.md)).
