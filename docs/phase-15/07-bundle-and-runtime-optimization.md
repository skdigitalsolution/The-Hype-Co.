# 07 — Bundle & Runtime Optimization

## 1. Bundle Size Progression (Phase 14 Baseline → Phase 15 Final)

Measured from clean `npm run build` (`tsc -b && vite build`) outputs:

| Chunk / Asset | Phase 14 Reported (`task-1416`) | Phase 15 Final (`task-1554`) | Delta |
| :--- | :--- | :--- | :--- |
| `dist/index.html` | `1.42 kB` (`0.60 kB` gzip) | `1.42 kB` (`0.60 kB` gzip) | `0` |
| Application CSS (`index-*.css`) | `68.30 kB` (`14.12 kB` gzip) | `68.30 kB` (`14.12 kB` gzip) | `0` |
| Application JS (`index-*.js`) | `95.07 kB` (`27.83 kB` gzip) | `95.84 kB` (`28.06 kB` gzip) | `+0.77 kB` raw / `+0.23 kB` gzip (`useDocumentVisible` + overlay playback guards) |
| `vendor-react-*.js` | `306.04 kB` (`96.43 kB` gzip) | `306.04 kB` (`96.43 kB` gzip) | `0` |
| `vendor-gsap-*.js` | `158.47 kB` (`63.11 kB` gzip) | `158.47 kB` (`63.11 kB` gzip) | `0` |
| `vendor-lenis-*.js` | `22.16 kB` (`6.21 kB` gzip) | `22.16 kB` (`6.21 kB` gzip) | `0` |
| `rolldown-runtime-*.js` | `0.59 kB` (`0.35 kB` gzip) | `0.59 kB` (`0.35 kB` gzip) | `0` |

## 2. Tree-Shaking, Dev Isolation & Listener Consolidation

- Verified zero leakage of development verification pages (`DesignSystemPage`, `ShellVerificationPage`, `Replay Preloader`) inside production `dist/assets/index-*.js` via exact string inspection.
- Preserved all GSAP plugins registered in `gsap.ts` cleanly without stripping required animations.
- Consolidated duplicate `visibilitychange` event listeners across `MarqueeSection`, `ShowcaseMarquee`, `HeroMedia`, and `ShowcaseCard` into shared hook `useDocumentVisible()`, reducing duplicate global document listener overhead while keeping component contexts clean.
- No new runtime npm dependencies were added (`package.json` unchanged).
