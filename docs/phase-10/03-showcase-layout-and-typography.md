# 03 — Showcase Layout, Proportions & Typography

Implemented inside [showcase.css](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/showcase.css), imported inside [index.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/index.css) after `@import 'tailwindcss'` to preserve `@layer theme, base, components, utilities;` priority.

## 1. Canvas & Seamless About Boundary
- `.home-showcase` renders on warm cream (`var(--color-bg-primary)` / `#FDF8F5`) directly below `AboutSection` with `max-width: 100%; min-width: 0; overflow-x: clip;` preventing pre-trigger `1.45x` / `1.22x` 3D card scales or horizontal marquee tracks from widening `scrollWidth` down to `320px`.
- [RootLayout.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/layouts/RootLayout.tsx) reinforces `min-w-0 flex-1 overflow-x-clip` cleanly on `<main>`.

## 2. Typographic Scale ([ShowcaseHeading.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/ShowcaseHeading.tsx))
- **Eyebrow (`.home-showcase-eyebrow`):** `DM Sans 500`, uppercase, `max(0.8125rem, 1.05em)`, left-aligned in `1fr auto 1fr` desktop/tablet header grid (centers cleanly stacked on `<= 767px`).
- **Display Title (`.home-showcase-title`):** `Barlow Condensed 800`, uppercase, `#000000`, `line-height: 0.85`, `letter-spacing: -0.015em`, `clamp(3rem, 6.25em, 8.5rem)` (`clamp(2.75rem, 12vw, 4rem)` below `768px`).
- **Card Footer Labels ([ShowcaseCard.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/ShowcaseCard.tsx)):** Black circular index badge (`01`–`06`), uppercase `DM Sans 500` service heading (`#000000`), `#FF5400` atmosphere sub-label, and desktop circular orange `ArrowIcon`.

## 3. Card Dimensions & Responsive Grid Columns
| Viewport Tier | Grid Columns | Gap | Card Height (`.home-showcase-card`) | Slide Tile (`.home-showcase-slide`) |
| :--- | :--- | :--- | :--- | :--- |
| Desktop (`>= 992px`) | `3` equal tracks | `clamp(1.25rem, 2em, 2.5rem)` | `clamp(32rem, 43em, 58rem)` | `clamp(12.5rem, 31.25em, 34rem)` |
| Tablet (`768–991px`) | `2` equal tracks | `1.5rem` | `clamp(29rem, 40em, 44rem)` | `clamp(12.5rem, 31.25em, 34rem)` |
| Mobile (`<= 767px`) | `1` column | `1.25rem` | `clamp(26rem, 35em, 36rem)` | `clamp(11.5rem, 52vw, 18rem)` |
