# FAQ reference analysis

Live Chrome inspected only the FAQ on [Two26 Studio](https://two26.studio/). The [archived opening state](../phase-01/references/desktop/15_home_1920x1080_faq.png) and [archived question switch](../phase-01/references/interactions/06_faq_item2_expanded.png) provide the earlier visual baseline.

The current reference renders ten questions. The first is open on load. Selecting a different question exchanges the open reply. Reselecting the active question leaves it open at all five measured widths. The left heading and illustration sit in a sticky column on desktop and tablet. Mobile presents the illustration beside the heading in normal flow and removes the reply avatar. The reference uses squared corners on the conversation bubbles. There is a pale-to-orange boundary after the last question. The orange area is the next section.

| Viewport | FAQ width × height | Display font / line | Closed question | Open question | First answer |
| --- | --- | --- | --- | --- | --- |
| 1920 × 1080 | 1920 × 1635 | 133.3 / 113.3 px | 1083 × 73 | 541 × 75 | 736 × 193 |
| 1440 × 900 | 1440 × 1227 | 100 / 85 px | 812 × 54 | 406 × 56 | 552 × 145 |
| 768 × 1024 | 768 × 1319 | 58.9 / 50.1 px | 413 × 50 | 310 × 52 | 281 × 243 |
| 390 × 844 | 390 × 1155 | 48 / 40.8 px | 374 × 51 | 281 × 72 | 299 × 116 |
| 375 × 812 | 375 × 1111 | 46.2 / 39.2 px | 360 × 49 | 270 × 70 | 288 × 111 |

All dimensions in the table are rounded CSS pixels from browser layout. Question surfaces measured RGB 242, 227, 218 and replies RGB 248, 238, 232, with RGB 51, 51, 51 text. At 1440 px the desktop question corners were 80 px with a square lower-left corner. The reply radius was 32 px with a square lower-right corner. At 1440 px both question and answer text measured 18 px. At 390 px they measured 16 and 13.6 px. The 1440 px screenshot shows the 20 px page gutter and 58 px reply badge.

The answer expands in height as the prior reply collapses, with slight overshoot before settling in sampled frames. From first observed change to first zero-height sample for the old reply was approximately 450–470 ms. The exact easing and first input-to-frame latency were not determined. The archive and live states show a narrow orange outline as an active cue. A plus/minus indicator is an implementation addition.

See the [computed styles and interaction samples](verification/reference/geometry.json) and [footer boundary](verification/reference/1920x1080-footer-boundary.png).

