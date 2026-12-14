# 11 — Services Page Performance, Bundle & Media Delivery Verification

## 1. Controlled `5x Desktop + 5x Mobile` Runs (`http://127.0.0.1:4179/services`, `cacheDisabled: true`)

Raw telemetry log: [services-performance-5x5.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-18/verification/performance/services-performance-5x5.json). Note: local unthrottled loopback tests do not represent field mobile networks, and standalone `lighthouse` CLI is not installed in this environment.

### Desktop (`1440 x 900`, `5` cold isolated runs)
- **LCP (ms):** `[288, 248, 260, 248, 268]` -> **Median: `260 ms`**
- **FCP (ms):** `[100, 84, 92, 88, 88]` -> **Median: `88 ms`**
- **CLS:** `0` across all `5` runs
- **TTFB (ms):** `[5.3, 3.6, 4.5, 5.2, 4.6]` -> **Median: `4.6 ms`**
- **TBT Proxy (`longTask > 50ms`, ms):** `[41, 28, 26, 22, 29]` -> **Median: `28 ms`**
- **Requests / Transferred Bytes:** `16` requests / `536,649` bytes per run (lazy `ServicesPage` chunks loaded cleanly; `0` initial MP4 streams!)
- **LCP Element:** Hero display text (`span.services-hero-line`)

### Mobile-Emulated (`390 x 844`, `5` cold isolated runs)
- **LCP (ms):** `[196, 204, 208, 200, 188]` -> **Median: `200 ms`**
- **FCP (ms):** `[72, 84, 92, 80, 84]` -> **Median: `84 ms`**
- **CLS:** `0` across all `5` runs
- **TTFB (ms):** `[2.9, 5.1, 13.2, 4.7, 4.8]` -> **Median: `4.8 ms`**
- **TBT Proxy (ms):** `[33, 27, 25, 21, 23]` -> **Median: `25 ms`**
- **Requests / Transferred Bytes:** `16` requests / `472,375` bytes per run
- **LCP Element:** Hero intro text (`p.services-hero-intro`)

## 2. Production Route Bundle Splitting (`npm run build`, `1.58 s`)
- **Lazy Services JS:** `dist/assets/ServicesPage-DI_ZRGNM.js` — **`26.47 kB` raw / `8.22 kB` gzip**
- **Lazy Services CSS:** `dist/assets/ServicesPage-BzV-0LLn.css` — **`12.92 kB` raw / `2.68 kB` gzip**
- **Shared Core JS / CSS:** `index-C4CKYUvX.js` (`101.83 kB / 30.30 kB`), `index-Dd5fhErz.css` (`64.71 kB / 13.46 kB`)
- **Inherited Optimization Opportunity:** `index.html` preloads Homepage hero poster WebPs globally, meaning direct entry to `/about` or `/services` downloads that poster image (kept intentionally untouched so Homepage LCP remains unchanged).
