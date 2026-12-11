# 09 — Accessibility & Usability Standards

## 1. Preserved Accessibility Protections
1. **Readable Minimum Typography Floors:** Whereas Two26 Studio scales raw `em` units aggressively, our body/label/caption classes clamp at legible floors (`>= 15px` body, `>= 14px` body-sm/buttons/pills, `>= 12px` labels/captions) at `992px–1024px` and `320px`.
2. **Visible Keyboard Focus Rings:** `:focus-visible` renders a crisp `2px solid #FF5400` outline (`var(--color-focus-ring)`) with `--focus-ring-offset` across `<Button>`, `<Pill>`, `<TextLink>`, and header anchor links (confirmed in Chrome DevTools via keyboard Tab navigation).
3. **Skip-to-Content & Semantic Landmark Order:** Preserved `.skip-link` in [RootLayout.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/layouts/RootLayout.tsx), semantic `<header>`, `<aside>`, `<section>`, `<nav aria-label="...">`, `<button type="button">`, and `<figure>`/`<figcaption>`.
4. **Decorative SVG Isolation:** All `<ArrowIcon>` and `<SectionLabel>` accent indicators apply `aria-hidden="true"` and `focusable="false"`.
5. **Contrast Accuracy:** Resolved the Tailwind v4 cascade-layer issue so dark `<Button>` text displays crisp `#FDF8F5` on `#000000` and `#FF5400` CTAs.
6. **Reduced Motion Parity:** `useReducedMotion()` + `@media (prefers-reduced-motion: reduce)` prevent forced parallax, marquee loops, or jarring translations for sensitive users.
7. **Native Scrolling & Zoom Intact:** `html` and `body` remain freely scrollable and zoomable (`user-scalable` unrestricted, zero global scroll-lock).

## 2. Documented Deviations from Reference Aesthetics
- Two26 Studio applies `html, body { position: fixed; overflow: hidden; }` alongside Lenis scroll hijacking and lacks conservative text floors on small viewports. THE HYPE CO. keeps native document flow intact in Phase 05 and guarantees keyboard/screen-reader accessibility without altering the visual aesthetic.
