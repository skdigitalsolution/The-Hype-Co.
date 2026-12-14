# 11 — Events Detail Performance, Route Chunk & Media Delivery Verification

## 1. Controlled `5x Desktop + 5x Mobile` Telemetry (`http://127.0.0.1:4179/services/events-live-experiences`, `cacheDisabled: true`)

Raw telemetry log: [events-performance-5x5.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-19/verification/performance/events-performance-5x5.json). Note: local unthrottled loopback checks do not represent field cellular latency, and standalone `lighthouse` CLI is not installed here.

### Desktop (`1440 x 900`, `5` cold isolated runs)
- **LCP (ms):** `[244, 208, 228, 232, 228]` -> **Median: `228 ms`** (`img.sdetail-hero-poster` on `5 / 5` runs)
- **FCP (ms):** `[100, 88, 104, 100, 92]` -> **Median: `100 ms`**
- **CLS:** `0` across all `5` runs
- **TTFB (ms):** `[2.7, 2.5, 4.7, 3.5, 3.1]` -> **Median: `3.1 ms`**
- **TBT Proxy (`longTask > 50ms`, ms):** `[42, 25, 24, 27, 22]` -> **Median: `25 ms`**
- **Transfer & Requests:** `17` requests / `2,436,504` bytes per run (poster-first Hero image + active Hero video preload cleanly loaded, zero gallery video preloads)

### Mobile-Emulated (`390 x 844`, `5` cold isolated runs)
- **LCP (ms):** `[196, 188, 200, 200, 200]` -> **Median: `200 ms`** (`img.sdetail-hero-poster` on `5 / 5` runs)
- **FCP (ms):** `[84, 76, 104, 96, 92]` -> **Median: `92 ms`**
- **CLS:** `0` across all `5` runs
- **TTFB (ms):** `[3.0, 3.3, 4.9, 4.7, 3.0]` -> **Median: `3.3 ms`**
- **TBT Proxy (ms):** `[19, 17, 16, 17, 16]` -> **Median: `17 ms`**
- **Transfer & Requests:** `17` requests / `2,407,454` bytes per run

## 2. Lazy Bundle Splitting & Preload Investigation (`Requirement 44`)
- **Events Detail Lazy Chunks:** `EventsLiveExperiencesPage-idXQfXG2.js` (`27.24 kB / 8.18 kB gzip`), `EventsLiveExperiencesPage-DrH8Sv-N.css` (`14.84 kB / 2.85 kB gzip`).
- **Preload Investigation (`index.html`):** Inspected static hero poster `<link rel="preload" as="image">` tags in `index.html`. Because Vite static builds ship a single HTML document ahead of React Router execution, deferring `/` poster preloads into JS would hurt real-network Homepage LCP; keeping `index.html` untouched preserves Phase 16 Homepage LCP safely as documented in Phase 17/18.
