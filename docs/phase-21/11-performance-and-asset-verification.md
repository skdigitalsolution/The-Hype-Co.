# Phase 21 — Performance & Asset Verification

## 1. Vite Production Bundle Measurements (`task-2471`, `1.06s`)
- `dist/index.html`: `2.88 kB` (`0.84 kB` gzip)
- `dist/assets/ExperientialMarketingPage-C89pocZv.js`: `24.40 kB` (`7.67 kB` gzip)
- `dist/assets/ExperientialMarketingPage-3E9KPguF.css`: `4.86 kB` (`1.21 kB` gzip)
- `dist/assets/ExhibitionsTradeShowsPage-KZ2CiiRd.js`: `27.24 kB` (`8.07 kB` gzip)
- `dist/assets/EventsLiveExperiencesPage-BcH9f20x.js`: `10.41 kB` (`4.25 kB` gzip)
- `dist/assets/ServiceDetailLayout-CFliBqFe.js`: `18.57 kB` (`4.62 kB` gzip)
- `dist/assets/ServiceDetailLayout-CJxBidga.css`: `15.36 kB` (`2.91 kB` gzip)
- `dist/assets/index-B8FlvvIQ.js`: `103.91 kB` (`30.70 kB` gzip)
- `dist/assets/index-Dd5fhErz.css`: `64.71 kB` (`13.46 kB` gzip)
- `dist/assets/vendor-gsap-DUMqESBb.js`: `158.47 kB` (`63.11 kB` gzip)
- `dist/assets/vendor-react-Dm0VNC3S.js`: `306.04 kB` (`96.43 kB` gzip)
- `dist/assets/vendor-lenis-B5Dkc5Zd.js`: `22.16 kB` (`6.21 kB` gzip)
- `dist/assets/rolldown-runtime-Dl_DZoUm.js`: `0.59 kB` (`0.35 kB` gzip)

## 2. 5×5 Uncached Loopback Performance Results (`experiential-performance-5x5.json`)
Executed over local preview loopback (`127.0.0.1:4179`, uncached, unthrottled; `17` requests, `473,218 B` desktop / `444,168 B` mobile, `0` video requests):

| Test Series | Run 1–5 LCP (ms) | Median LCP (ms) | LCP Element | FCP (ms) | CLS | TTFB (ms) | TBT Proxy (ms) |
| :--- | :---: | :---: | :--- | :---: | :---: | :---: | :---: |
| Desktop (`1440×900`) | `264, 252, 276, 248, 248` | **`252 ms`** | `span.sdetail-hero-line` | `76–108 ms` | `0` | `2.6–4.8 ms` | `26–43 ms` |
| Mobile (`390×844`) | `220, 204, 216, 200, 216` | **`216 ms`** | `p.sdetail-hero-supporting` | `80–104 ms` | `0` | `3.1–4.7 ms` | `21–44 ms` |

## 3. Cleanliness & Caveats
- `dist-files.txt` lists `83` packaged production files with `0` client docs, `0` unoptimized media, and `0` debug routes.
- Global homepage poster preloads in `index.html` remain preserved so `/` LCP is unaffected, contributing `~128–157 KB` on direct inner-route entry.
- Loopback timings reflect local Windows hardware without simulated cellular throttling.
