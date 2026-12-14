# Phase 20 — Performance & Asset Optimization Verification

## 1. Vite Production Bundle Measurements (`npm run build`)
Build completed cleanly in `1.27s`:
- `dist/index.html`: `2.88 kB` (`0.84 kB` gzip)
- `dist/assets/ExhibitionsTradeShowsPage-DN99iNLP.js`: `27.24 kB` (`8.08 kB` gzip)
- `dist/assets/ExhibitionsTradeShowsPage-D5MJTuSv.css`: `4.72 kB` (`1.20 kB` gzip)
- `dist/assets/ServiceDetailLayout-Dw0UnhGp.js`: `18.11 kB` (`4.55 kB` gzip)
- `dist/assets/ServiceDetailLayout-CJxBidga.css`: `15.36 kB` (`2.91 kB` gzip)
- `dist/assets/index-CuVLBgiU.js`: `103.25 kB` (`30.61 kB` gzip)
- `dist/assets/index-Dd5fhErz.css`: `64.71 kB` (`13.46 kB` gzip)
- `dist/assets/vendor-gsap-DUMqESBb.js`: `158.47 kB` (`63.11 kB` gzip)
- `dist/assets/vendor-react-Dm0VNC3S.js`: `306.04 kB` (`96.43 kB` gzip)
- `dist/assets/vendor-lenis-B5Dkc5Zd.js`: `22.16 kB` (`6.21 kB` gzip)
- `dist/assets/rolldown-runtime-Dl_DZoUm.js`: `0.59 kB` (`0.35 kB` gzip)

## 2. 5×5 Uncached Loopback Performance Results (`exhibitions-performance-5x5.json`)
Executed cleanly over Chromium loopback (`127.0.0.1:4179`) with cache disabled (`17` requests per load, `473,437 B` desktop / `444,387 B` mobile):

| Run Set | Run 1–5 LCP (ms) | Median LCP (ms) | FCP (ms) | CLS | TTFB (ms) | TBT Proxy (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Desktop (`1440×900`) | `256, 244, 216, 244, 244` | **`244 ms`** | `80–84 ms` | `0` | `2.7–3.1 ms` | `28–35 ms` |
| Mobile (`390×844`) | `212, 204, 204, 192, 204` | **`204 ms`** | `72–84 ms` | `0` | `2.4–3.4 ms` | `20–34 ms` |

## 3. Honest Performance Caveats
- Measured over local Vite preview loopback with zero artificial throttling; real-world mobile LTE LCP will be higher.
- Static `index.html` preserves `<link rel="preload" as="image">` for homepage hero posters (`157 KB` desktop / `128 KB` mobile), which accounts for the initial asset transfer on direct entry to `/services/exhibitions-trade-shows-conferences`. Keeping `/` fast without regressions outweighs refactoring static HTML preloads into per-route client injection.
- `dist-files.txt` confirms `81` packaged files and `0` leaked `docs/`, `source-assets/`, raw videos, or debug scripts.
