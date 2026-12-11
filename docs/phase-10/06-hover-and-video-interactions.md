# 06 — Hover Brush-Mask & Video Playback Strategy

## 1. Independent SVG Brush Hover Reveal ([ShowcaseCard.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/ShowcaseCard.tsx))
Active exclusively on fine desktop pointers (`matchMedia('(hover: hover) and (pointer: fine)') && !prefersReducedMotion`):
- **Independent Brush Geometry:** Renders an SVG `<mask>` over the hover poster (`viewBox="0 0 709 1012"`) animated via `DrawSVGPlugin` (`d="M80,-40 C280,170 40,390 675,290 C110,590 615,670 65,940 C385,840 655,1030 695,1070"`).
- **Choreography:** Draws `drawSVG: '100% 100%' -> '0% 100%'` with `strokeWidth: 0 -> 1380` over `1.15s` (`power1.inOut`), reversing smoothly at `1.3x` on `mouseleave` (`elastic.out(1.15, 0.35)` subtle arrow rotation on enter).
- **Lazy Hover Loading:** Secondary `<image href={hoverPoster.posterUrl}>` mounts only after first `mouseenter` (`hoveredOnce`), ensuring zero hover-poster bandwidth at page load. Verified rapid 3× hover/leave reversals leave zero stuck masks ([02_rapid_hover_reversal_clean_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/interactions/02_rapid_hover_reversal_clean_1440x900.png)).

## 2. Video Loading, Offscreen Pause & Error Resilience
- Only `3` muted H.264 MP4 slots exist in the entire Showcase (`VID-04` and `VID-08` on primary marquee copy 0; `VID-09` vertical 9:16 inside ShowcaseCard 03).
- **Zero Startup Fetching:** All `<video>` tags specify `preload="none"` and sit over local WebP posters (`dj-stage-poster.webp`, `festival-audience-poster.webp`, `cultural-night-event-poster.webp`).
- **Offscreen Pausing:** Per-tile `IntersectionObserver` pauses marquee videos cleanly when scrolled offscreen or into the cards grid (verified `paused: true` at `y = 4144`), and plays Card 03's vertical clip only when visible.
- **Autoplay Denial & Error Fallback:** `.play().catch(...)` suppresses unhandled rejection warnings silently while keeping poster imagery crisp; `onError` sets `videoFailed = true`, unmounting `<video>` and leaving the full-resolution WebP poster visible (`uncaughtError: null`).
