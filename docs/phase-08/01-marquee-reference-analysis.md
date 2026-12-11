# Marquee reference analysis

The archived Two26 homepage shows one orange ribbon crossing the blush-to-cream seam. Lettering follows the curve and tilts with it. The arc rises from the left to a crest right of center, then slopes slightly back toward the right edge. The dots share the lettering's movement. The field above the ribbon comes from the hero and the field below leads to About. [Two26 Studio](https://two26.studio/) · [Phase 01 layout audit](../phase-01/08-layout-system-analysis.md) · [Phase 01 motion audit](../phase-01/10-animation-and-motion-audit.md)

| Archived viewport | Visible ribbon geometry estimated from screenshot |
| --- | --- |
| 768 × 1024 | Orange top edge around y 790 at left, crest near y 690 at x 525 and right edge near y 705. Approximately 82 px thick at the crest. |
| 390 × 844 | Top edge around y 704 at left, crest near y 654 at x 265 and right edge near y 662. Approximately 42 px thick at the crest. |
| 375 × 812 | Top edge around y 677 at left, crest near y 630 around x 250 and right edge near y 636. Approximately 40 px thick at the crest. |
| 1920 × 1080 | The saved About frame shows the outgoing strip at the upper left. The full arc is outside this captured scroll position. |
| 1440 × 900 | The saved hero frame ends above the ribbon. |

Phase 01 identifies an autonomous continuous loop and estimates 15–25 seconds per cycle. The exact path, speed, direction and scroll-linked modulation could not be independently measured from those frames. The live endpoint was reachable through web retrieval, but direct rendered-browser inspection was unavailable in this environment. The Phase 08 leftward direction and 20-second period are implementation choices. There is no additional entrance, velocity boost, rotation animation or pin.
