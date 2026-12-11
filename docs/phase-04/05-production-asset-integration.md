# 05 — Production Asset Integration

**Manifest Source Verified:** [`docs/phase-03/production-asset-manifest.json`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-03/production-asset-manifest.json) (`53/53` files verified present on disk; `0` missing).

---

## 1. Runtime Asset Architecture
- **Lean Runtime Registry ([`src/data/assets.ts`](file:///C:/Users/Home/Desktop/the-hype-co/src/data/assets.ts)):** Contains only minimal runtime metadata (`url`, `width`, `height`, `durationSeconds`, `aspectRatio`, `posterUrl`, `altTemplate`). The full research `production-asset-manifest.json` is **not** imported into the JS bundle.
- **Public URL Resolution ([`src/utils/assetUrl.ts`](file:///C:/Users/Home/Desktop/the-hype-co/src/utils/assetUrl.ts)):** Uses `import.meta.env.BASE_URL` so deployed sub-path builds resolve `/assets/...` cleanly.
- **Canonical Deduplication:** Shared photographs (`IMG-01`, `IMG-02`) exist once on disk and are referenced across the 8 typed categories in [`src/data/services.ts`](file:///C:/Users/Home/Desktop/the-hype-co/src/data/services.ts).
- **Zero Source Exposure:** `source-assets/` (`385.19 MiB` originals, `.docx` files, licence screenshots) and `tools/media-processing/` are strictly outside `public/` and `src/`, never included in `dist/`.

## 2. Hero Media Configuration ([`src/data/heroMedia.ts`](file:///C:/Users/Home/Desktop/the-hype-co/src/data/heroMedia.ts))
- **Desktop (`VID-02`):** Primary `hero-desktop-1080p.mp4` (`1920×1080`, `10.01s`), Lightweight `hero-desktop-720p.mp4` (`1280×720`), Poster & reduced-motion fallback `hero-desktop-poster.webp` (`1280×720`).
- **Mobile (`VID-01`):** Primary `hero-mobile-720p.mp4` (`720×1280`, `11.63s`), High-Quality `hero-mobile-1080p.mp4` (`1080×1920`), Poster & reduced-motion fallback `hero-mobile-poster.webp` (`720×1280`).
- **Poster-First Startup Verified:** Phase 04 loads only `the-hype-co-logo-400w.webp`, the 2 hero WebP posters, and the 5 lightweight image `srcSet` thumbnails — avoiding loading all `49.01 MiB` of MP4 assets on startup.
