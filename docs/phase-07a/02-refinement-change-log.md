# Refinement change log

| Property | Phase 07 | Applied refinement | Basis |
| --- | --- | --- | --- |
| Desktop headline | 7 em / 0.84 | 6.5 em / 0.90 | Reduce the overly wide first line while keeping the existing two-line block height. |
| Tablet headline | 7 em / 0.84 | 6.5 em / 0.84 | Bring the three-line block closer to the reference width and height. |
| Desktop service pills | Centered row below both lines | Distribute across the space beside the shorter second line and beneath its edge | The reference distributes annotations around the headline. Keep all headline glyphs readable. |
| Video frame radius | 16 px | 4 px | Reduce the visible card treatment. Stock footage still needs a distinct boundary. |
| Heading word motion | 16 px / 40 ms stagger | 8 px / 20 ms stagger | The reference audit emphasized opacity. Shorten the total reveal from 1.03 s to 0.89 s and reduce translation. |
| Color | #E04A00 on #F9E2E1 | Retain | Current contrast is 3.30:1. The reference orange yields 2.61:1. |

Desktop pills use absolute positioning with 12% horizontal insets, a zero bottom inset and space-between alignment. The center shell's list item translates down by 76% of its own height and the right item by 16%. The source rotations stay at −7°, +4° and −5°. Desktop media now starts after a `clamp(2.5rem, 3.3vw, 4rem)` gap from the heading block. Its aspect ratio, width and centered object position stay the same.

| Viewport | Type size before → after | Media top before → after | Media frame after | Hero height before → after |
| --- | ---: | ---: | ---: | ---: |
| 1920 × 1080 | 149.3 → 138.7 px | 503.5 → 433.5 px | 1574.4 × 699.7 px | 1299.2 → 1229.2 px |
| 1440 × 900 | 112 → 104 px | 380.5 → 325.1 px | 1180.8 × 524.8 px | 977.3 → 921.9 px |
| 1024 × 768 | 79.6 → 74.0 px | 299.4 → 261.1 px | 839.7 × 373.2 px | 723.8 → 685.5 px |
| 768 × 1024 | 103.1 → 95.8 px | 423.7 → 405.1 px | 629.8 × 279.9 px | 742.0 → 723.4 px |
| 390 × 844 | 56.2 px | 310.0 px | 358.0 × 286.4 px | 628.4 px |
| 375 × 812 | 54.0 px | 301.1 px | 343.0 × 274.4 px | 607.5 px |

[Phase 07 baseline](../phase-07/verification/chrome-results.json) · [Phase 07A measurements](verification/chrome-results.json)
