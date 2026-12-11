# Phase 08 completion report

An animated, edge-to-edge ribbon now follows the homepage hero. It uses the approved **EVENTS • EXHIBITIONS • EXPERIENCES** tagline in cream Barlow Condensed 800 on orange. The path rises to a crest at 68% of the ribbon width. Each 20-second cycle travels left along the curve by the measured phrase length, approximately 1031 px at 1440 and 328 px at 390. There is a pause button and a static reduced-motion presentation. The ribbon ends on the warm cream canvas for the future About section.

| Requirements | Status | Evidence |
| --- | --- | --- |
| 1–5, 7–14. Scope, architecture, reference review, original content, palette and geometry | Completed | An isolated marquee component reads the approved company tagline. Its calibrated arc, responsive type and bullets follow the archived transition. |
| 6, 24. Live reference measurements and comparisons | Partially Completed | Five boards use real archived captures. The full reference strip at the two desktop sizes and exact reference motion remain unverified. |
| 15, 18–21. Loop, responsive behavior, lifecycle, accessibility and performance | Completed | More than 32 seconds of sampled motion on each of two widths, all 11 viewport targets, measured resize continuity, user pause and a static mode. No new asset or dependency loads. |
| 16–17. Additional scroll and entrance effects | Not Applicable | The ribbon moves autonomously and scrolls into view naturally. Reference evidence did not establish a separate entrance or a verified scroll-driven transform. |
| 22–23, 29. Hero integration and neutral bottom boundary | Completed | The marquee is mounted below the existing hero and owns its transition spacing. The cream boundary is ready for the future About section. |
| 25–27. Browser interaction, previous-feature regression and code checks | Completed | Production and development Chrome checks, screenshot and motion evidence, and successful format, typecheck, lint, format check and build. Physical phones remain unverified. |
| 28, 30. Documentation and handoff | Completed | The reports, per-viewport images, measurements and recording are included. |

The licensed type, shorter tagline, existing event footage and accessible control account for visible differences. Phase 09 awaits explicit approval.

[Tablet comparison](verification/comparisons/768x1024.webp) · [Phone comparison](verification/comparisons/390x844.webp) · [Desktop implementation](verification/desktop/1440x900.png) · [Motion recording](verification/animations/marquee-motion.mp4) · [Browser and performance report](06-browser-and-performance-verification.md)
