# 07 — Responsive Behaviour & Accessibility

## 1. Viewport Adaptation Across All 11 Targets
- **Grid Collapse:** `3` equal columns (`>= 992px`) -> `2` columns (`768px–991px`) -> `1` column (`<= 767px`), while header switches to mobile toggle below `768px`.
- **Card Heights & Perspective Tuning:** `43em` -> `40em` -> `35em` with mobile 3D tilt softened (`scale: 1.22`, `rotateX: 18deg`) via `gsap.matchMedia()`.
- **Overflow Containment:** Fixed initial `320×568` overflow cleanly via `min-w-0 overflow-x-clip` on `<main>` ([RootLayout.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/layouts/RootLayout.tsx)) and `.home-showcase*` containers ([showcase.css](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/showcase.css)), verified in Chrome at `320×568` (`scrollWidth: 320 === innerWidth: 320`).

## 2. Reduced Motion & Assistive Semantics
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Renders only `1` canonical set (`6` marquee tiles) inside a horizontally scrollable track (`transform: none`), hiding `"Pause showcase reel"`.
  - Omits all `<video>` mounts inside `#home-showcase` (posters & responsive `srcSet` WebPs only).
  - Renders all `6` cards immediately settled flat (`scale: 1`, `clipPath: none`).
  - Verified cleanly at `1440×900` ([03_reduced_motion_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/interactions/03_reduced_motion_1440x900.png)).
- **Accessibility Improvements over Reference:**
  - Marquee clones carry `aria-hidden="true"` so screen readers read the 6 items once.
  - Added an explicit `"Pause showcase reel"` / `"Play showcase reel"` button (`aria-pressed`) complementing automatic offscreen/hidden-tab pausing.
  - Cards use non-clickable `<article>` elements (zero deceptive `<a>` project links) paired with descriptive stock `alt` text and an explicit stock disclosure.
