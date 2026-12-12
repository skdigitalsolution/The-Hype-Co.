# Footer and contact reference analysis

Live Chrome inspected the [Two26 Studio homepage](https://two26.studio/) at five viewports. The Phase 01 [footer entry](../phase-01/references/desktop/16_home_1920x1080_footer_top.png), [complete footer](../phase-01/references/desktop/17_home_1920x1080_footer_bottom.png) and [contact overlay](../phase-01/references/interactions/04_contact_modal_open.png) establish the archived visual baseline.

| Viewport | Footer height | Footer heading / line | Footer CTA | Contact heading / line | Close |
| --- | ---: | --- | --- | --- | --- |
| 1920 × 1080 | 1080 px | 80 / 84 px | 147 × 48 px | 171 / 137 px | 114 × 48 px |
| 1440 × 900 | 900 px | 60 / 63 px | 110 × 36 px | 128 / 102 px | 86 × 36 px |
| 768 × 1024 | 1024 px | 55 / 58 px | 101 × 33 px | 103 / 83 px | 82 × 34 px |
| 390 × 844 | 844 px | 40 / 42 px | 110 × 36 px | 80 / 64 px | 86 × 36 px |
| 375 × 812 | 812 px | 38 / 40 px | 106 × 35 px | 77 / 62 px | 87 × 37 px |

Values are rounded rendered CSS dimensions. The reference footer is viewport-wide. It moves naturally into view after the FAQ. Orange RGB 255, 84, 0 supports cream headlines, a black CTA, right-side links and an oversized brand mark near the bottom edge. Mobile stacks the main groups and keeps the contact overlay's Close control near the top-right. The fixed overlay covers the viewport, locks underlying scrolling, and contains two direct email groups and an illustration. Chrome found zero form elements in the overlay at all five sizes.

A rounded orange shape rises into view in the opening capture. The first headline character starts at approximately half scale in sampled computed transforms. The fixed overlay box itself stays in place. The closing state was hidden around 0.55–0.62 s after trace start, including event dispatch. Exact easing and the full curtain timeline were not derived. See the [rendered measurements and transform samples](verification/reference/measurements.json), [opening](verification/reference/1440x900-opening.png), [closing](verification/reference/1440x900-closing.png), and [FAQ boundary](verification/reference/footer-entry.png).
