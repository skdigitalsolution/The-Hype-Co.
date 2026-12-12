# Execution reference analysis

The [Two26 Studio homepage](https://two26.studio/) places its five-card testimonial interaction between Services and FAQ. The live text view confirmed the order and card count. The archived 1920 × 1080 captures provide the visual basis for this phase.

- [Section entry](../phase-01/references/desktop/13_home_1920x1080_testimonials_head.png) shows a left-aligned eyebrow, a centered-column two-line title set flush left, and an inset orange stage on a warm neutral surface.
- [Initial stack](../phase-01/references/desktop/14_home_1920x1080_testimonials_stack.png) shows a flat cream front card with four overlapping edges and a vertical dash index. Image-space estimates are 1,868 px for the stage width, 1,109 × 602 px for the first card, about 22 px for the radius, and 114 px between heading baselines. The first card is approximately 1.84:1.
- [Card two and cursor](../phase-01/references/interactions/05_testimonials_card2_cursor.png) shows an approximately 80 px black circle with an upward arrow, the second active dash, and a taller second card at the same width.
- The [Phase 01 motion audit](../phase-01/10-animation-and-motion-audit.md) estimates a 0.5–0.7 s toss and restack and describes tap-to-advance. The live captures below refine that estimate.

## Live Chrome measurements

Chrome accessed the page from a fresh profile. The body hosting each stack measured one viewport in height at each sampled size. The colored inset sits inside that measured body. The front card varies in height with its content.

| Viewport | Heading font / line height | First cream card | Card radius |
| --- | --- | --- | --- |
| 1920 × 1080 | 133.33 / 113.33 px | 1109 × 603 px | 21.33 px |
| 1440 × 900 | 100 / 85 px | 832 × 457 px | 16 px |
| 768 × 1024 | 58.94 / 50.10 px | 575 × 322 px | 11.05 px |
| 390 × 844 | 48 / 40.8 px | 299 × 398 px | 8.8 px |
| 375 × 812 | 46.15 / 39.23 px | 288 × 383 px | 8.46 px |

The foreground card is centered in the stage. The cards cluster as a landscape fan on desktop and tablet, and a portrait fan on phones. The mobile dash index sits below the fan. See the [rendered geometry](verification/reference/geometry.json) and the corresponding captures in the same directory.

In the initial live stack, the five measured matrices resolve to approximately 0°, +6.8°, −5.5°, +8.2° and −8.5°, with no resting translation or scale. DOM layering runs from 5 at the front to 1 at the rear. Origins are centered on each card. The desktop arrow points up in the upper stage region and down in the lower region. At 1440 px its visible circle is approximately 60 px across. Forward drops the first card to layer 1 and progresses the remaining cards. Touch emulation triggered progression from the upper region at 390 px. See the [desktop cursor](verification/reference/1440x900-cursor.png) and [motion samples](verification/animations/reference-motion.json).
