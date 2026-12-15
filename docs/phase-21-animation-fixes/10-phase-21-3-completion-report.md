# Phase 21.3 completion report

Feasible typography, label, scroll-reveal and responsive corrections are implemented and locally verified across all six implemented routes. The existing design is preserved. No page development, Phase 22, public deployment or indexing activation occurred.

## Findings and corrections

Eight existing/requested bug groups were addressed:

1. Home hero labels: removed bottom-of-container positioning drift; labels follow measured headline fragments.
2. Home manifesto labels: replaced far-edge percentages with execution/Creating/impact word anchors while retaining the five-line desktop measure and original label copy/rotation.
3. About hero labels: anchored Planning/Production to the heading instead of the complete hero/media row. Empty SplitText clones and animated transforms are excluded from geometry.
4. Missing short-screen manifesto reveal (including inflated inline-link line height): retained the reversible word/pill scrub in natural flow when a safe pin cannot fit; fitting layouts retain the original pin/distance. Actual Header height sets clearance.
5. Hero entrance: supported word masks restore the requested masked reveal, synchronized with existing readiness; this remains an entrance, not a scroll animation.
6. Truncated Showcase captions: text wraps without changing the card/media architecture.
7. Enlarged-text overflow: corrected specific nowrap and grid/min-content constraints in Home, About, Services, shared service detail and Footer. No global type reduction or new clipping workaround.
8. Stock caption layering: local stacking now keeps the existing disclosure above video.

One temporary implementation bug was also caught and fixed: directly observing SplitText anchors retained detached nodes on resize. The final hook observes stable containers/label wrappers and cleans up its callbacks. A readiness guard prevents first-paint sticker jumps; it does not hide overflow or remove labels.

The normal-size baseline manifesto animation already worked. Its absence was reproduced on short/non-fitting layouts, not falsely claimed to affect every normal viewport. Normal settled header overlap was not reproduced at 1440/390, but safe clearance is now explicit. Other Services/detail prose and line reveals worked in runtime samples and were preserved, not replaced with a generic fade.

## Source files modified in this phase

- src/hooks/useFloatingLabels.ts
- src/pages/home/HomePage.tsx
- src/pages/home/hero.css
- src/pages/home/AboutSection.tsx
- src/pages/home/about.css
- src/pages/home/ShowcaseSection/ShowcaseCard.tsx
- src/pages/home/ShowcaseSection/showcase.css
- src/pages/home/ServicesSection/services.css
- src/pages/about/AboutPage.tsx
- src/pages/about/about.css
- src/pages/services/servicesPage.css
- src/pages/service-detail/serviceDetail.css
- src/components/layout/Footer/footer.css

These thirteen source files are separate from pre-existing Phase 21.2 changes already present in the workspace. Verification helpers, ignored baseline/browser fixtures and this documentation were also added. Fonts, palette tokens, Header/navbar source, media assets/licences, route configuration and shared animation/scroll providers were not changed.

## Verification outcome

| Area | Actual result |
| --- | --- |
| Routes | Six implemented routes audited; no reserved route treated as implemented |
| Responsive | 90 before and 90 after route/viewport combinations; no document overflow; additional final label checks at fifteen widths |
| Scroll states | 70 actual progress samples across five scrubbed text sections × desktop/phone, including reverse scroll |
| Motion | Twelve actual desktop/phone MP4 recordings; all encodes exited 0 |
| Hero entrance | 70 sampled frames, opacity/displacement reaches settled state, rotations retained |
| Header clearance | Desktop manifesto copy top 176.02px versus header bottom 73.625px throughout the sampled pin |
| Native zoom | 24 actual page-zoom checks; DPR and CSS width changed at fixed outer window; no document overflow |
| Enlarged text | 320px / 32px root: no accidental visible static heading/pill overflow; horizontal Services navigator remains intentional |
| Lifecycle | Ten six-route same-document cycles in each of Chromium and Edge; no duplicates, detached triggers, nested words or orphaned observer targets |
| Interactions | Active-pin ContactModal open/close, breakpoint resize, mobile-menu Escape and all-route reduced motion checked |
| Code quality | All five required npm scripts passed; production build and diff whitespace check passed |
| Artifact | Private-file path scan clean; pre-release indexing protection preserved |

The single existing Lenis instance/ticker integration is unchanged. No global killAll, competing animation engine or continuous React scroll-state loop. The new geometry helper measures after font/size changes, with bounded scheduled work and teardown.

## Performance

Matched gzip-server paired medians for the modified pages:

| Target | Before LCP | After LCP | Before FCP | After FCP | Before long-task excess | After long-task excess |
| --- | --- | --- | --- | --- | --- | --- |
| / / 1440px | 436 ms | 476 ms | 436 ms | 476 ms | 43 ms | 77 ms |
| / / 390px | 256 ms | 248 ms | 256 ms | 248 ms | 64 ms | 54 ms |
| /about / 1440px | 360 ms | 336 ms | 108 ms | 92 ms | 59 ms | 54 ms |
| /about / 390px | 352 ms | 356 ms | 96 ms | 112 ms | 25 ms | 34 ms |

Home desktop's +40ms local LCP and higher initial long-task proxy are recorded; other paired LCP differences are small/mixed. Initial media request counts did not increase. The first-paint sticker CLS regression was corrected: final Home desktop .000047 versus baseline .000085, About .000010 both builds, mobile 0. App JS adds 2,191 raw bytes against the reconstructed baseline. These are unthrottled synthetic measurements, not real-user performance or Lighthouse scores. Report 09 contains all-route medians, raw data, server/baseline provenance and comparison limits.

## Evidence paths

- Before states and geometry: verification/before/ and before/audit.json.
- Settled corrected sections: verification/after/.
- Fifteen-size captures: verification/desktop/, tablet/ and mobile/ (after-home/about captures updated after final label correction).
- Paired before-left/after-right boards and viewport contact sheets: verification/comparisons/.
- Actual 0/25/50/75/100% and reverse captures/values: verification/scroll-progress/.
- Home recordings: verification/animations/home-1440.mp4 and home-390.mp4.
- About recordings: verification/animations/about-1440.mp4 and about-390.mp4.
- Services/detail recordings: corresponding route-name-1440.mp4 and route-name-390.mp4 in the same animations folder.
- Lifecycle, observers, zoom, performance, chunks and code-quality logs: verification/regressions/.

## Remaining verification limits

Physical-device, Safari/Firefox and live screen-reader coverage remain unverified; complete accessibility conformance and field performance are not asserted. Native zoom checks prove actual zoom/reflow, not pixel-perfect whole-page review at every zoom. The original reference pin distance/easing is not known precisely; earlier documented implementation timings are retained. No separate client screenshot bitmaps were attached. A small PR lockup internal-width signal and offscreen marquee/navigation content are distinguished from accidental clipping rather than suppressed.

No known reproducible targeted typography/label bug remains in the verified configurations. Existing client-content approval requirements from Phase 21.2 remain unchanged. Stop at Phase 21.3; Phase 22 requires a new explicit instruction.

Final production-preview Home recheck after the below-fold inline-link fit correction (three cold loads per size):

- 1440px: median LCP 300ms, FCP 300ms, CLS 0.000047, 15 requests.
- 390px: median LCP 240ms, FCP 240ms, CLS 0.000000, 17 requests.

The all-route and paired-server tables above precede that last below-fold-only CSS line-box adjustment; this final recheck and link-fit.json validate the completed Home build. Raw samples are in verification/regressions/performance-final-home.json.
