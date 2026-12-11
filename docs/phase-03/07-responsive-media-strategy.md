# 07 — Future Frontend Responsive Media & Performance Strategy

**Scope:** Architecture recommendations only (no React components or frontend code implemented in Phase 03).

---

## 1. Responsive Images (`srcset` + `sizes` + Aspect Ratio Safety)
- **Standard `<img>` / `<picture>` Delivery:**
  - Provide all four WebP widths (`480w`, `768w`, `1280w`, `1920w`) in `srcSet`, defaulting `src` to `1280w`.
  - Match `sizes` precisely to Two26 Studio's 3-column desktop / 2-column tablet / 1-column mobile card grid:
    - **Grid Card (`3-col desktop / 2-col tablet / 1-col mobile`):** `sizes="(max-width: 767px) 94vw, (max-width: 991px) 46vw, 31vw"`
    - **Full-Width Editorial / Banner:** `sizes="100vw"`
- **Preventing Layout Shifts (CLS = 0):**
  - Always set explicit `width` and `height` HTML attributes (or CSS `aspect-ratio`) on every media wrapper matching the container proportion (`overflow-hidden`, `object-cover`).
  - Use `object-position` carefully per photo (e.g., on `IMG-03` wedding mandap, center on the golden floral pillars; on `IMG-02` street booth, center upper-mid booth + crowd).
- **Below-the-Fold Lazy Loading:**
  - Above-the-fold hero media: `loading="eager"`, `fetchPriority="high"`.
  - All lower sections (Services, Showcase Marquee, Grid Cards): `loading="lazy"`, `decoding="async"`.

---

## 2. Desktop vs. Mobile Hero Video Delivery (Avoid Dual Downloads)
- **Never** mount both desktop (`16:9`) and mobile (`9:16`) `<video>` elements simultaneously with CSS `display: none` — browsers still fetch `preload` / autoplay streams for hidden `<video>` tags!
- **Recommended Implementation:**
  1. Render the `<video>` element conditionally using a JS media query hook (`window.matchMedia('(max-width: 767px)')` or portrait orientation check) **OR** dynamically inject `<source>` only for the active breakpoint.
  2. **Preload Strategy:** Set `poster` immediately to `hero-desktop-poster.webp` (or `hero-mobile-poster.webp`) so First Contentful Paint / LCP paints instantaneously while the video buffers; use `preload="metadata"` (or initiate playback right after the Preloader finishes `onReady`).
  3. **Playback Attributes:** Always include `autoPlay`, `muted`, `loop`, `playsInline`, and `disablePictureInPicture`.

---

## 3. Decorative Videos, IntersectionObserver & Reduced Motion
- **Preload Policy for Off-Screen Videos:** Use `preload="none"` + WebP `poster` for every Showcase Marquee or Service preview `<video>` below the fold.
- **Viewport Playback Control (`IntersectionObserver`):**
  - Attach an `IntersectionObserver` (`rootMargin: '200px 0px'`, `threshold: 0.1`): call `video.play()` only when entering viewport and `video.pause()` immediately when scrolled off-screen to preserve GPU/battery during Lenis smooth scrolling and ScrollTrigger 3D transforms.
- **`prefers-reduced-motion: reduce` Fallback:**
  - When `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is `true`, do **not** render or autoplay decorative `<video>` loops — render the high-resolution WebP `poster` image directly inside the exact same container dimensions.
- **Autoplay Failure Fallback:**
  - Because `poster` is always set to a verified frame-matched WebP image, low-power mode or blocked autoplay gracefully displays a sharp editorial still without blank boxes.

---

## 4. GSAP, ScrollTrigger & Lenis Compatibility
- **Video Container Transforms (3D Cards & Marquees):**
  - Keep `<video>` inside an overflow-clipped wrapper (`rounded-[...]` + `transform: translateZ(0)`) so GSAP 3D perspective rotations (`rotateX`/`rotateY`) and `ScrollTrigger` pins hardware-accelerate cleanly without Safari/Chrome video border flicker.
- **Trigger Refresh After Media Dimensions Stabilize:**
  - Fixed container aspect ratios (`aspect-[3/4]`, `aspect-[16/9]`, `43em` height) ensure `ScrollTrigger.refresh()` calculations never drift as lazy images decode.
- **Page-Specific Chunking:**
  - Load only Hero + Showcase Marquee assets on `/`; load vertical/service clips strictly on their respective `/services/:slug` routes.
