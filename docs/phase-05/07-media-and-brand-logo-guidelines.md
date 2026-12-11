# 07 — Media Presentation Primitives & Brand Logo Guidelines

## 1. Media Container Primitive ([MediaFrame.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/media/MediaFrame.tsx))
Supports canonical responsive photographs (`IMAGE_REGISTRY`) and poster-first video previews (`VIDEO_REGISTRY`) with zero autoplay video downloads during design-system verification.

| Prop / Option | Supported Values | Behavior |
| :--- | :--- | :--- |
| `imageId` | `'IMG-01'..'IMG-05'` | Emits full `480w / 768w / 1280w / 1920w` WebP `srcSet` with `sizes`, `width`, `height`, `loading="lazy"` |
| `posterForVideoId` | `'VID-01'..'VID-14'` | Renders local extracted WebP frame (`hero-desktop-poster.webp`, `hero-mobile-poster.webp`, etc.) with `0` `<video>` requests |
| `aspect` | `'landscape'` (`4/3`), `'portrait'` (`3/4`), `'square'` (`1/1`), `'wide'` (`16/9`), `'auto'` | Enforces non-distorted CSS `aspect-ratio` containers without modifying underlying files |
| `objectFit` & `objectPosition` | `'cover'` / `'contain'`, CSS focal coordinate | Keeps natural photo geometry and avoids destructive hard cropping |
| `radius` | `'none'`, `'card'` (`1rem`), `'stage'` (`1.5rem`) | Aligns corners with reference showcase tiles |
| `perspectiveStage` | `boolean` | Wraps with `.media-perspective-stage` (`perspective: 800px; transform-style: preserve-3d;`) for future GSAP 3D card transitions |

Verified rendered assets on `/`:
- `IMG-01` (`corporate-event-auditorium-480w.webp`, `411×274`)
- `IMG-02` (`indian-event-booth-480w.webp`, `411×548`)
- `IMG-03` (`indian-wedding-stage-480w.webp`, `411×274`)
- `VID-02` poster (`hero-desktop-poster.webp`, `1280×720`)
- `VID-01` poster (`hero-mobile-poster.webp`, `720×1280`)

## 2. Original Brand Logo Surface Evaluation
Source evaluated: [the-hype-co-logo-400w.webp](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/brand/optimized/the-hype-co-logo-400w.webp) (`1:1`, `#000000` opaque background, `400×400` WebP from original `1600×1600` [image.webp](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/brand/image.webp)). Tested unmodified across all four surfaces in [03_design_system_media_logo_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-05/verification/desktop/03_design_system_media_logo_1440x900.png):

| Surface | Contrast & Visual Assessment | Phase 06+ Recommendation |
| :--- | :--- | :--- |
| `#000000` (Black) | Seamless native integration; square boundary disappears cleanly | Ideal without extra chrome inside dark footer / black badge |
| `#FDF8F5` (Warm Cream) | High contrast, though sharp `#000000` square sits visibly on light surface | Frame cleanly in dark rounded capsule/card OR obtain client-approved horizontal/transparent mark |
| `#F9E2E1` (Soft Blush Pink) | Prominent black block against open Blush hero space | Do not float unframed across transparent light navbar; obtain horizontal/transparent version or render editorial text wordmark paired with dark crest badge |
| `#FF5400` (Primary Orange) | Bold editorial block; black canvas isolates inner `#FF5000` emblem cleanly | Suitable inside contained square stamps / dark-orange split overlays |

> [!NOTE]
> The original square black-background logo was NOT recolored, traced into an unauthorized SVG, or stripped of its black box during Phase 05. Requesting a client-supplied transparent PNG/SVG and horizontal wordmark lockup remains a recommended pre-launch deliverable.
