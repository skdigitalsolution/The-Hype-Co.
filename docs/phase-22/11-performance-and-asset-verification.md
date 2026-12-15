# Phase 22 — Performance & Media Asset Verification (`SRV-04`)

## 1. Build Bundle Analysis (`npm run build`)

Production build (`tsc -b && vite build`, `240` modules transformed cleanly in `2.20s`):
- Route CSS chunk: `dist/assets/MiceCorporateTravelPage-CfZq4eMI.css` (`7.07 kB` raw / `1.61 kB` gzip)
- Route JS chunk: `dist/assets/MiceCorporateTravelPage-C_t4G7Db.js` (`19.01 kB` raw / `6.70 kB` gzip)
- Shared detail layout: `ServiceDetailLayout-Bxs_kjCS.js` (`19.11 kB` / `4.74 kB` gzip), CSS (`15.83 kB` / `2.99 kB` gzip)
- Zero concurrent videos on `SRV-04` (`videoCount: 0`; hero & capabilities leverage light optimized WebP 3D studio renders `< 63 kB`).

---

## 2. Cold Uncached Loopback Web Vitals (`5×5` Medians)

*(Measured on local Vite preview `http://127.0.0.1:4185` with Chromium network cache disabled; local loopback metrics reflect build efficiency and asset payload rather than external carrier RTT.)*

| Metric (Median of 5 Runs) | Desktop (`1440×900`) | Mobile (`390×844`) |
| :--- | :--- | :--- |
| **FCP** | `100 ms` | `92 ms` |
| **LCP** | `268 ms` (`img.mice-hero-render-img`) | `232 ms` (`img.mice-hero-render-img`) |
| **CLS** | `0` | `0` |
| **TTFB** | `4.8 ms` | `3.2 ms` |
| **TBT Proxy (Long Tasks > 50 ms)** | `23 ms` | `19 ms` |
| **Initial Requests** | `23` | `23` |
| **Initial Transferred Bytes** | `646,273 B` | `546,833 B` |

Raw per-run measurements archived at `docs/phase-22/verification/performance/mice-performance-5x5.json`.
