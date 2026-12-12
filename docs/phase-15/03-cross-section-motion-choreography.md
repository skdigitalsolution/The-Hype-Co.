# 03 — Cross-Section Motion Choreography

Evaluation of adjacent section pacing and transitions across scroll order `1 → 9` using preserved tokens in [motionTokens.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/animations/presets/motionTokens.ts).

## 1. Boundary-by-Boundary Rhythm

| Boundary | Transition Mechanism | Findings & Preservation Decision |
| :--- | :--- | :--- |
| Preloader → Hero | Blush curtain slides up (`0.75s power3.inOut`); `hasCompletedPreloader` releases Hero SplitText & video | Synchronized cleanly; zero white flash or clipped entrance; skipped once per `sessionStorage`. |
| Hero → Curved Marquee | Seamless blush curve crest (`Q` quadratic ribbon top filled `#F9E2E1`) overlaps bottom of Hero cleanly | Negative margin (`-clamp(0.75rem, 3vw, 2.25rem)`) blends seamlessly on desktop; clean spacer rule above `<= 479px`. |
| Marquee → Pinned About | Curved ribbon transitions cleanly into warm `#FDF8F5` cream stage before top `pin: true` | `AboutSection` disables pin cleanly when `copy.offsetHeight > availableHeight` or viewport `< 420px`. |
| About → Showcase | `About` releases pin (`1125px` @ `1440px`), immediately entering `ShowcaseMarquee` square tiles | `refreshPriority: 0` (About) settles cleanly before `refreshPriority: -1` (Showcase). |
| Showcase → Services | Cream padding frames `(WHAT WE DO)` / `OUR SERVICES` directly above the `#F9C8B3` path top-right origin | `refreshPriority: -2` (Services) finishes `DrawSVG` `0% → 100%` cleanly at `bottom 92%` before maxScroll. |
| Services → Execution | Services ribbon exits bottom-left above centered `GOOD IDEAS. GREAT EXECUTION.` stacked fan | Execution stage renders without conflicting pins; added overlay guard so floating custom arrow hides when modal/menu opens. |
| Execution → FAQ | Clean `#FDF8F5` section rhythm into asymmetrical sticky FAQ column + interactive list | `ResizeObserver` debounces `ScrollTrigger.refresh(true)` (`200ms`) after accordion `450ms` transitions so Footer stays positioned. |
| FAQ → Footer | Seamless transition from FAQ cream canvas to full-viewport `#FF5400` Footer without extra pins or back-to-top clutter | Preserved native transition; verified `footer.top` recalculates accurately (`10907 → 10909`) when FAQ answers switch. |

## 2. Motion Adjustments Made in Phase 15

- Left individual section easing/timing tokens (`0.5s` DrawSVG nav, `20s` marquee loop, `144 px/s` showcase velocity, `1.25s power3.out` perspective cards, `1.2` Services scrub, `back.out(3.5)` badge pops, `0.45s` FAQ, `0.75s / 0.55s` ContactModal) unchanged because each already matched Two26 Reference motion character cleanly.
- Refined **cross-section execution gating**: Execution's hover arrow now clears immediately when `isMobileMenuOpen || isContactOpen` becomes `true`, and background animations/videos pause cleanly under full-screen overlays.
