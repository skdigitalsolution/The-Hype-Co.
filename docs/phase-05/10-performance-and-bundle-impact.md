# 10 — Performance & Bundle Impact Report

## 1. Production Build Comparison (Phase 04 Baseline vs. Phase 05 Final Build)

Latest `npm run build` (`vite v8.4.2`, `131 modules transformed`, built in `635ms`):

| Artifact | Phase 04 Uncompressed | Phase 05 Uncompressed | Phase 05 Gzipped | Delta / Note |
| :--- | ---: | ---: | ---: | :--- |
| `dist/index.html` | `1.07 kB` | `1.42 kB` | `0.60 kB` | Added 2 critical `.woff2` `<link rel="preload">` tags |
| `dist/assets/index-*.css` | `17.26 kB` | `27.02 kB` | `6.16 kB` | `+1.97 kB` gzipped for full typography, tokens, layout & motion CSS |
| `dist/assets/index-*.js` | `24.04 kB` | `46.12 kB` | `12.27 kB` | Includes `DesignSystemPage` dev showcase + UI/media primitives |
| `dist/assets/rolldown-runtime-*.js` | — | `0.59 kB` | `0.35 kB` | Vite chunk helper |
| `dist/assets/vendor-lenis-*.js` | `22.16 kB` | `22.16 kB` | `6.21 kB` | Unchanged |
| `dist/assets/vendor-gsap-*.js` | `158.47 kB` | `158.47 kB` | `63.11 kB` | Unchanged |
| `dist/assets/vendor-react-*.js` | `306.00 kB` | `306.04 kB` | `96.43 kB` | Unchanged |

## 2. Asset Loading Hygiene (Verified via Chrome DevTools Network)
- **Self-Hosted Font Footprint:** `4` local `.woff2` files totaling **`73,412` bytes (`71.69 KB`)**; `0` external font CDN connections.
- **Initial Asset Requests:** Only `the-hype-co-logo-400w.webp` and page bundles loaded above the fold; below-the-fold images (`IMG-01`, `IMG-02`, `IMG-03`, desktop/mobile hero posters) waited cleanly via `loading="lazy"` until scrolled into view.
- **Zero Bulk Library Bloat:** Only `5` curated preview `.webp` images and `1` logo file loaded during full page scroll (`0` `<video>` requests; remaining `47` optimized production media files untouched).
- **Isolated Tooling:** Both `tools/media-processing/node_modules/` and `tools/font-eval/node_modules/` are ignored via `.gitignore` and excluded from Vite bundling.
