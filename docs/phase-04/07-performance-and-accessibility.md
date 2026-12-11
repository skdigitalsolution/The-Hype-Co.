# 07 — Performance & Accessibility Foundation

---

## 1. Accessibility Baseline Implemented
- **Semantic Landmarks:** `RootLayout` provides `<a href="#main-content" className="skip-link">` + `<main id="main-content">`.
- **Keyboard & Focus Visibility:** Global `:focus-visible` rule (`2px solid #FF5400`, `2px` offset) in `src/styles/reset.css`.
- **Reduced Motion:** CSS `@media (prefers-reduced-motion: reduce)` rule + reactive TypeScript `useReducedMotion()` hook (`src/hooks/useReducedMotion.ts`) integrated into `SmoothScrollProvider` and future hero/video fallbacks.
- **Native Scroll Preserved:** No `html, body { position: fixed; overflow: hidden; }` or text-selection disabling rules applied in Phase 04.
- **SEO & Metadata (`index.html`):** `<html lang="en">`, responsive viewport, `theme-color: #FF5400`, accurate description from verified client info, unmodified brand logo icon, zero fake structured data or unconfirmed canonical URL.

## 2. Performance & Bundle Split Results
- **Chunk Isolation (`vite.config.ts`):**
  - `vendor-react` (`306.00 kB` / `96.42 kB` gzip)
  - `vendor-gsap` (`158.47 kB` / `63.11 kB` gzip)
  - `vendor-lenis` (`22.16 kB` / `6.21 kB` gzip)
  - App code (`24.04 kB` / `6.82 kB` gzip) + CSS (`17.26 kB` / `4.19 kB` gzip)
- **Zero Eager Bulk Media Fetch:** Startup page loads only lightweight WebP thumbnails (`srcSet` + `loading="lazy"` on below-fold cards) and poster stills, keeping total production `49.01 MiB` asset library out of initial page load.
