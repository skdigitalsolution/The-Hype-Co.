# 01 — Services Section Reference Analysis

## 1. Live Reference Inspection Summary

Targeted live browser inspection of `https://two26.studio/` was performed at `1440x900`, `768x1024`, and `390x844` across initial entry through `100%` scroll progress without copying proprietary SVG paths, copy, or illustrations. Reference evidence frames were archived in [verification/comparisons](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-11/verification/comparisons/).

| Feature | Two26 Studio Reference (`7` Nodes) | THE HYPE CO. Adaptation (`8` Nodes) |
| :--- | :--- | :--- |
| Section background | `#FDF8F5` warm cream | `#FDF8F5` (`var(--color-bg-primary)`) |
| Eyebrow + Display Title | `OUR SERVICES` (`18px`) + `THIS IS OUR THING` (`100px`, `line-height: 0.85`) | `(WHAT WE DO)` (`16.81px` @ `1440px`) + `OUR` / `SERVICES` (`105.66px`, `line-height: 0.85`) |
| Desktop/Tablet SVG | Single rollercoaster ribbon (`1616x2187`, `16px` round stroke, `2` loop-de-loops) | Original $C^1$ path (`1600x2450`, `16px` round stroke, `2` loop-de-loops, steep node crossings) |
| Mobile SVG | Simplified S-curve (`407x1556`, `0` loops, switches below `768px`) | Original S-curve (`400x1760`, `8px` round stroke, `0` loops, alternating pockets) |
| Active / Inactive Path Colors | `#FF5400` over soft peach inactive track | `#FF5400` (`--color-brand-primary`) over `#F9C8B3` (`--color-service-path-inactive`) |
| ScrollTrigger Behavior | `scrub: 1.2`, `pin: false`, `start: 'top 70%'`, no moving travel dot | `scrub: 1.2`, `pin: false`, `start: 'top 70%'`, `end: 'bottom 92%'`, `refreshPriority: -2` |
| Node Activation | Badges & tilted `#FDF8F5` (`1px solid #FF5400`) capsules pop via `back.out(3.5)` ahead of stroke | Matched elastic spring overshoot (`back.out(3.5)`) + clean reverse hide hysteresis (`-0.015`) |

## 2. Structural Deviations Justified by Client & Usability Scope

1. **Eight Service Nodes Instead of Seven:** Accommodates all 8 confirmed service categories (`SRV-01` through `SRV-08`) from client documentation cleanly across a `1600x2450` desktop canvas and `400x1760` mobile canvas.
2. **Tablet Readability Floor (`>= 12px`):** Reference tablet inspection measured reference capsule text scaling down below readable legibility (`~6.58px`); Hype Co. enforces a strict `12px` minimum capsule floor across `1024px`, `992px`, and `768px`.
3. **Steep Desktop Node Inflections:** Reference curves occasionally pass near adjacent right-hand display text; Hype Co. desktop anchors use vertical-dominant inflection tangents (`|ty| > |tx|`) so letters remain unobstructed.
