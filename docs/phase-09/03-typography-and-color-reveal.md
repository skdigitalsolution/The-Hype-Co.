# Typography and color reveal

The manifesto uses self-hosted Barlow Condensed 800, 1.04 line height, −0.02 em tracking, uppercase display and centered balanced wraps. DM Sans 500 sets the eyebrow and pills. No additional webfont requests are needed.

| Role | Color | Contrast against cream |
| --- | --- | ---: |
| Initial large text | #B38670 | 3.04:1 |
| Active front | #FF5400 | 3.06:1 |
| Settled text | #000000 | 19.92:1 |
| Background | #FDF8F5 | — |

The archived orange and black are reproduced. The initial peach is darkened from the sampled reference #FBA97F to meet large-text contrast on the warm cream canvas. Forced-color mode uses system CanvasText. The original paragraph remains black when animation is unavailable.

SplitText creates 17 word wrappers once per animation instance. Each word spends 0.12 timeline units transitioning to orange and 0.12 more transitioning to black. A linear stagger distributes starts over 0.72 units in reading order. Word 17 settles at 0.96 of the 1.08-unit timeline, about 89% of the scroll span. The values are timeline weights controlled by scroll, so they do not prescribe elapsed time. [Animation recipe](../../src/pages/home/AboutSection.tsx) · [Browser frames and measurements](verification/chrome-results.json)
