# 05 — 3D Perspective-to-Flat Card Transitions

Implemented inside [ShowcaseGrid.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/ShowcaseGrid.tsx) and [showcaseMotion.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/showcaseMotion.ts).

## 1. Two-Layer Perspective & Mask Parameters
Using `gsap.matchMedia()` so desktop and mobile viewports animate harmoniously without edge clipping:

| Parameter | Desktop / Tablet (`>= 768px`) | Mobile (`<= 767px`) | Settled State |
| :--- | :--- | :--- | :--- |
| Mask `clipPath` | `inset(42.5% 42.5% 42.5% 42.5%)` | `inset(32% 32% 32% 32%)` | `inset(0% 0% 0% 0%)` |
| Mask `borderRadius` | `36px` | `28px` | `0px` |
| Card `transformPerspective` | `800px` | `800px` | `800px` (`clearProps` on unmount) |
| Card `rotateZ` (`even / odd`) | `-4deg / +4deg` | `-3deg / +3deg` | `0deg` |
| Card `rotateY` (`even / odd`) | `-16deg / +16deg` | `-10deg / +10deg` | `0deg` |
| Card `rotateX` | `25deg` | `18deg` | `0deg` |
| Card `scale` | `1.45` | `1.22` | `1` |
| Duration / Ease | `1.25s`, `power3.out` | `1.25s`, `power3.out` | — |

## 2. ScrollTrigger Lifecycle & About Pin Coordination
- Each `.home-showcase-card-mask` mounts an individual ScrollTrigger (`id: home-showcase-card-${idx}`, `start: 'top 85%'`, `toggleActions: 'play none none reverse'`, `invalidateOnRefresh: true`).
- **`refreshPriority: -1`** guarantees GSAP measures every Showcase trigger **after** `AboutSection`'s pinned `ScrollTrigger` (`refreshPriority: 0`), ensuring exact `pinSpacing` offsets across font loads and window resizes without disturbing Hero, Marquee, or About triggers.
- Live Chrome measurements confirmed: pre-trigger `inset(42.5%)` / `scale(1.45)` -> mid-flight `inset(19.75% 0% 0%)` / `scale(1.2091)` (`01_cards_mid_3d_transition_1440x900.png`) -> settled flat (`04_cards_row1_settled_1440x900.png`) -> smooth reversal on scroll back above `top 85%`.
