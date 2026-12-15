# Browser, performance and regression verification

## Environment and baseline provenance

Windows, Chrome for Testing 159.0.8154.6 (Chromium package 1255) and Microsoft Edge 156.0.4314.58. Production preview is local only at 127.0.0.1:4179. No deployment or indexing activation. Browser versions are recorded in browsers.json.

Initial pre-edit captures were collected. An initial cold sample caught the preloader too early; the settled baseline was recaptured after overlay removal using an isolated source reconstruction in ignored tools/.phase213-baseline. That fixture restores the original Home sources plus the existing Phase 21.2 content/link/caption additions and retains the other existing pages. It does not initialize or replace the application and is not published. Comparisons are actual browser renders of that baseline, not fabricated boards. Baseline Tailwind scanning occurs in a separate fixture root, so it is not a bit-identical prior production artifact; CSS-byte comparisons carry that limitation.

## Responsive, zoom and lifecycle

The before and after Chrome matrices cover 90 combinations each (six routes × fifteen sizes), five scroll positions per combination and actual hero PNGs. No document-level horizontal overflow. A small internal PR lockup scrollWidth excess is retained as visible glyph/lockup bearing within the section. Targeted label rectangles and final Home/About captures supplement width checks. Final-labels.json covers all fifteen widths of both modified label compositions after the final anchor-selection/readiness correction.

Chrome native default page zoom was tested at 100/125/150/200% on all six routes (24 checks), with emulated device metrics cleared. The outer window remained 780px, DPR changed 1→1.25→1.5→2 and innerWidth 764→611→509→382; visualViewport.scale remained 1. No horizontal document overflow. This is page zoom, not CSS scaling or viewport resizing. Native zoom evidence is metric-based; it is not a pixel-perfect whole-page comparison at every zoom level. Root-text enlargement is a separate 320px/32px test. Static checks find no accidental visible heading/pill overflow; the Services nav remains intentionally horizontally scrollable.

Both browsers completed ten same-document six-route cycles and active-pin resize/ContactModal/mobile-menu/reduced-motion checks. Final observer instrumentation reports no orphaned targets; trigger IDs do not duplicate and detached triggers/nested Home words do not accumulate. Zero runtime exceptions in the recorded matrix/lifecycle logs. Pin state is responsive, preserved where it fits and natural-flow where it does not. Normal-motion entrance sampling records 70 real frames: eight Home words change from opacity 0 / y 92.625px to opacity 1 / y 0; all three pill rotations settle intact. The readiness flag is true by the final sample.

## Performance measurements

Three network-cache-cleared loads per page/device, 1.8-second observation window, unthrottled loopback. Mobile means 390×844 viewport/device emulation, not real phone performance. Resource Timing byte totals exclude navigation HTML. Long-task excess sums durations above 50ms and is not Lighthouse TBT. No scores or FPS numbers are fabricated.

The first diagnostic run exposed both a visible sticker placement shift (Home CLS .0080 / About .0103) and mismatched HTTP compression. The labels now stay unpainted only until their measured coordinates are ready; this guards initialization, not overflow. Both normal/reduced-motion labels remain available after measurement. Home CLS fell to .000047 and About returned to .000010. Initial diagnostic data is retained as performance-initial.json and excluded from the final compression-matched comparison.

The baseline performance helper on 4181 uses gzip. The complete route sample compares it with production preview on 4179:

| Page | Width | Before LCP | After LCP | Before CLS | After CLS | Requests before → after |
| --- | --- | --- | --- | --- | --- | --- |
| / | 1440 | 284 ms | 372 ms | 0.000085 | 0.000047 | 15 → 15 |
| / | 390 | 224 ms | 296 ms | 0.000000 | 0.000000 | 17 → 17 |
| /about | 1440 | 340 ms | 364 ms | 0.000010 | 0.000010 | 18 → 18 |
| /about | 390 | 328 ms | 344 ms | 0.000000 | 0.000000 | 18 → 18 |
| /services | 1440 | 216 ms | 228 ms | 0.000696 | 0.000696 | 18 → 18 |
| /services | 390 | 268 ms | 216 ms | 0.000000 | 0.000000 | 18 → 18 |
| /services/events-live-experiences | 1440 | 224 ms | 288 ms | 0.001448 | 0.001453 | 18 → 18 |
| /services/events-live-experiences | 390 | 216 ms | 232 ms | 0.000000 | 0.000000 | 18 → 18 |
| /services/exhibitions-trade-shows-conferences | 1440 | 232 ms | 280 ms | 0.004575 | 0.004523 | 18 → 18 |
| /services/exhibitions-trade-shows-conferences | 390 | 216 ms | 236 ms | 0.000000 | 0.000000 | 18 → 18 |
| /services/experiential-marketing-brand-activations | 1440 | 264 ms | 244 ms | 0.004611 | 0.004461 | 19 → 19 |
| /services/experiential-marketing-brand-activations | 390 | 232 ms | 220 ms | 0.000000 | 0.000000 | 19 → 19 |

FCP, long tasks, media requests, exact LCP elements, requests/bytes and playing-video counts are retained in performance.json and performance-summary.json. Initial media requests did not increase: Home and Events detail each have one video request/playing video, other initial route samples zero. All-route final request counts match the baseline. Transfer differences are approximately 1–2kB per target after matching compression.

Because the first final sample showed timing variation, Home/About were additionally compared on identical gzip static-server implementations (4181 baseline / 4182 final), alternating before/after order for three paired rounds:

| Target | Before LCP | After LCP | Before FCP | After FCP | Before long-task excess | After long-task excess |
| --- | --- | --- | --- | --- | --- | --- |
| / / 1440px | 436 ms | 476 ms | 436 ms | 476 ms | 43 ms | 77 ms |
| / / 390px | 256 ms | 248 ms | 256 ms | 248 ms | 64 ms | 54 ms |
| /about / 1440px | 360 ms | 336 ms | 108 ms | 92 ms | 59 ms | 54 ms |
| /about / 390px | 352 ms | 356 ms | 96 ms | 112 ms | 25 ms | 34 ms |

This matched-server follow-up finds Home desktop LCP +40ms (~9%), Home mobile −8ms, About desktop −24ms and About mobile +4ms. One-time split/mask/anchor initialization adds some work; these small synthetic samples cannot isolate causality or establish a field-performance improvement. No sustained scroll-time measurement loop was introduced. The desktop Home long-task proxy increase remains recorded rather than hidden. Physical-device/CPU-throttled validation remains outside this run.

The actual final JS is 111,416 bytes versus reconstructed baseline 109,225 (+2,191 bytes); gzip 33,263 versus 32,589 in the local zlib comparison. Lazy About JS 18,412 versus 17,922. Final shared CSS 67,098 bytes versus fixture 64,035; fixture scanning means that CSS difference is not attributable entirely to the refinement. Chunk details are in chunks.json. Existing route/media splitting is preserved.

## Quality, artifact and limitations

format, typecheck, lint, format:check and build passed with exit 0 (npm.cmd on this PowerShell host). Logs and checks.json are saved. git diff --check passes. The final dist file list contains no DOCX, source-assets, internal docs, tools or environment-file paths; robots.txt still disallows indexing and the existing noindex policy is unchanged.

Remaining limits: no physical Android/iOS, Safari/Firefox, live screen reader or complete WCAG certification; no heap-allocation census; exact original reference pin distance/easing unavailable; initial client screenshot files were not present in the attachment. The supplied narrative, archived images/motion reports and actual local reproductions were used. Twelve MP4s and 70 progress captures are actual browser frames; stepped capture and host scheduling prevent an FPS guarantee. Temporary capture/harness errors were corrected and do not count as site failures.

Final production-preview Home recheck after the below-fold inline-link fit correction (three cold loads per size):

- 1440px: median LCP 300ms, FCP 300ms, CLS 0.000047, 15 requests.
- 390px: median LCP 240ms, FCP 240ms, CLS 0.000000, 17 requests.

The all-route and paired-server tables above precede that last below-fold-only CSS line-box adjustment; this final recheck and link-fit.json validate the completed Home build. Raw samples are in verification/regressions/performance-final-home.json.
