# 06 — Full-Screen Animated Preloader

## 1. Visual & Brand Treatment ([Preloader.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Preloader/Preloader.tsx), [preloader.css](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Preloader/preloader.css))
- **Backdrop:** Full-viewport fixed blush curtain (`#F9E2E1`, `height: 100dvh`, `z-index: 2000`).
- **Brand Staging:** Unmodified original `the-hype-co-logo-400w.webp` placed inside `.hype-preloader-logo-card` (`#000000` rounded-xl frame, clipped entrance `inset(12% round 20px) -> inset(0% round 20px)` + scale `0.84 -> 1`), ringed by an independent geometric SVG orbital circle + top registration arc drawn via `DrawSVGPlugin` (`0% -> 100%`, `#FF5400` + `#000000`), paired cleanly with `THE HYPE CO.` / `EVENTS • EXHIBITIONS • EXPERIENCES`.
- **No Unlicensed/Unapproved Assets:** Neither Two26's wordmark geometry nor fake numerical percentages appear anywhere in the preloader; DrawSVG operates strictly on independent SVG geometry around the preserved raster mark.

## 2. Choreography Timing & Measured Behavior
Measured live in Chrome DevTools at `1440×900` (`01_preloader_orbital_draw_1440x900.png` -> `02_preloader_logo_reveal_1440x900.png` -> `03_preloader_exit_1440x900.png`):
1. `0ms`: Overlay mounts with `'preloader'` scroll lock active.
2. `0.0s–0.95s`: Orbital ring draws `0% -> 100%` (`power3.inOut`), accent arc follows (`0.75s`), logo card reveals (`0.65s`), tagline settles (`0.45s`).
3. Concurrent Readiness Gate (`waitForFontsAndLogo`): Waits for `document.fonts.ready`, logo `<img>` decode/load, and a `1450ms` minimum presentation beat — guarded by a strict **`3000ms` fail-safe timeout** (`MAX_PRELOADER_WAIT_MS`) so slow connections or failed fonts can never lock the site.
4. Exit Wipe (`~2000ms–2309ms` observed): Logo caption lifts (`0.28s power2.in`) and blush curtain slides cleanly up (`yPercent: -100`, `0.55s power3.inOut`), calling `completePreloader()` and unlocking scrolling.

## 3. Session Continuity, Reduced Motion & Accessibility
- Stores `the-hype-co-preloader-seen = "true"` in `sessionStorage`, preventing re-runs on reloads or future React Router navigations within the same browser session.
- Emulating `prefers-reduced-motion: reduce` collapses animation delays to a brief opacity fade (`~150ms`) with zero large transforms.
- Dev-only replay trigger renders strictly when `import.meta.env.DEV` is enabled (excluded cleanly from `npm run build` / `npm run preview`). Background `<header>` and `<main>` carry `inert` while preloader overlay (`role="status"`, `aria-live="polite"`) is active.
