# 09 — Reference Fidelity Comparison (Two26 Studio vs. THE HYPE CO.)

Comparison boards rendered directly from Chrome captures of both sites inside [comparisons/](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/comparisons/):
- [01_comparison_desktop_header.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/comparisons/01_comparison_desktop_header.png)
- [02_comparison_nav_pill_hover.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/comparisons/02_comparison_nav_pill_hover.png)
- [03_comparison_cta_hover.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/comparisons/03_comparison_cta_hover.png)
- [04_comparison_mobile_menu_open.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/comparisons/04_comparison_mobile_menu_open.png)
- [05_comparison_preloader.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/comparisons/05_comparison_preloader.png)

## 1. Confirmed Matching Characteristics
- **Desktop 3-Column Header Rhythm:** Transparent fixed top bar, left cream rounded pills, centered brand anchor, right two-line metadata + `#000000` magnetic CTA pill with circular `#FF5400` arrow badge.
- **Hover Physics:** Left pill `0.5s` forward / `1.4x` reverse DrawSVG `#FF5400` sweep (`Work` pill matches Two26 contrast); `Let's Talk` CTA expands right `#FF5400` orb across the black pill (`03_comparison_cta_hover.png`) with `0.35x`/`0.15x` tracking and `elastic.out(1.1, 0.4)` return.
- **Mobile Menu Structure:** Frosted `#F9E2E1` translucent backdrop, orange-bordered rounded square corner toggle morphing to `×`, right-aligned large editorial cream pills stacked above black `Let's Talk` CTA (`04_comparison_mobile_menu_open.png`).
- **Preloader Surface & Beat:** Full-screen `#F9E2E1` blush curtain drawing `#FF5400` SVG strokes before exiting smoothly (`05_comparison_preloader.png`).

## 2. Documented Deviations & Justified Adaptations
1. **Original Square Brand Mark:** `the-hype-co-logo-400w.webp` sits on a `#000000` square canvas rather than Two26's inline `TWO 26` horizontal SVG, framed gently in a rounded black badge so the client emblem, wordmark, and tagline stay untouched.
2. **4 Left Navigation Pills vs. 2:** Accommodates `Home`, `About`, `Services`, `Work` cleanly via tighter tablet gutters (`<= 991px`) without overlapping the centered logo.
3. **Confirmed Regional Meta vs. Reference Hours:** Uses confirmed `EVENTS • EXHIBITIONS` / `Maharashtra, India` rather than inventing office hours (`Monday–Friday 10:00–17:00`).
4. **Licensed Typography:** Uses `Barlow Condensed` + `DM Sans` (`SIL OFL-1.1`) rather than unlicensed `MD Nichrome Test` / `Neue Montreal`.
5. **Accessibility Enhancements:** Added `Tab` trapping, `inert` background handling, `Escape` focus return, `prefers-reduced-motion` static CSS hover fallback, and dynamic overlay-only scroll locks.
