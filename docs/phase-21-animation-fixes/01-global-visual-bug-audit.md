# Global visual bug audit

Six implemented routes audited from the existing registry: /, /about, /services, /services/events-live-experiences, /services/exhibitions-trade-shows-conferences and /services/experiential-marketing-brand-activations. Work and the other five service details remain unimplemented; no new route was created. The supplied attachment contains bug descriptions but no separate screenshot files. Actual local before captures were collected instead.

| ID | Verified issue / scope | Root cause | Resolution |
| --- | --- | --- | --- |
| B01 | Home hero stickers detached from type | Bottom-aligned service list and percentage transforms independent of headline fragments | Stable phrase anchors, outer positioned labels, existing inner motion |
| B02 | Home manifesto stickers far from text | 92%/93%/88% edge offsets on a large editorial container | Measured execution/Creating/impact word anchors |
| B03 | About Planning/Production drift into media/body | Percentages referenced the complete hero including its lower media row | Heading-only positioning wrapper, nonempty text anchors and line edges |
| B04 | Normal-motion manifesto reveal missing on short/non-fitting screens | Fit check reverted the entire GSAP context and returned without a reveal | Fit-aware pin or natural-flow scrub; same reversible colors and pill timing |
| B05 | Hero heading lacks requested reveal mask | Existing word entrance used opacity and small displacement without word masks | Supported SplitText word masks and masked displacement; still entrance-only |
| B06 | Showcase service captions clipped | truncate utilities force ellipsis at 320/768/992/1024px samples | Natural wrapping inside the existing caption composition |
| B07 | Enlarged-text overflow across pages | Single-line pills, implicit grid minimums, long heading words, Footer's minimum track | Targeted wrapping/min-width:0/minmax(0,1fr) fixes; no global font reduction |
| B08 | Hero stock disclosure hidden by video | Absolutely positioned video paints after the caption with no caption stacking level | Local z-index:1 on the disclosure |

Eight pre-existing/requested correction groups above; one additional temporary observer bug was found during implementation and corrected: observing SplitText's replaceable anchors retained detached nodes after resizing. Final hook observes stable containers/label wrappers only. Final observer/trigger tests distinguish this corrected intermediate attempt from the initial website.

Normal-size manifesto header overlap was not reproduced in the settled baseline at 1440 or 390; measured header height and fit are now used explicitly. An early harness sample caught the preloader before its lock effect; it was rejected and captures were repeated after overlay removal. Baseline reveal does work at normal desktop/phone sizes; it was not universally absent. Short-screen suppression was reproducible at 568×320.

Evidence: verification/before/audit.json includes route, viewport, scroll position, selectors/classes, bounding rectangles, fonts, actual triggers and color samples. Before/after hero/manifesto PNGs and paired boards are retained. The full baseline matrix is verification/regressions/before-matrix.json.
