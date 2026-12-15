import fs from 'node:fs';const root='docs/phase-21-animation-fixes/',dir=root+'verification/regressions/';
const rows=JSON.parse(fs.readFileSync(dir+'performance-summary.json'));const pairs=JSON.parse(fs.readFileSync(dir+'performance-paired-summary.json'));
const table='| Page | Width | Before LCP | After LCP | Before CLS | After CLS | Requests before → after |\n| --- | --- | --- | --- | --- | --- | --- |\n'+rows.filter(x=>x.phase==='before').map(a=>{const b=rows.find(x=>x.phase==='after'&&x.path===a.path&&x.w===a.w);return `| ${a.path} | ${a.w} | ${a.lcp} ms | ${b.lcp} ms | ${a.cls.toFixed(6)} | ${b.cls.toFixed(6)} | ${a.requests} → ${b.requests} |`}).join('\n');
const pairedTable='| Target | Before LCP | After LCP | Before FCP | After FCP | Before long-task excess | After long-task excess |\n| --- | --- | --- | --- | --- | --- | --- |\n'+pairs.filter(x=>x.phase==='before').map(a=>{const b=pairs.find(x=>x.phase==='after'&&x.path===a.path&&x.w===a.w);return `| ${a.path} / ${a.w}px | ${a.lcp} ms | ${b.lcp} ms | ${a.fcp} ms | ${b.fcp} ms | ${a.longExcess} ms | ${b.longExcess} ms |`}).join('\n');
fs.writeFileSync(root+'09-browser-performance-and-regression.md',`# Browser, performance and regression verification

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

${table}

FCP, long tasks, media requests, exact LCP elements, requests/bytes and playing-video counts are retained in performance.json and performance-summary.json. Initial media requests did not increase: Home and Events detail each have one video request/playing video, other initial route samples zero. All-route final request counts match the baseline. Transfer differences are approximately 1–2kB per target after matching compression.

Because the first final sample showed timing variation, Home/About were additionally compared on identical gzip static-server implementations (4181 baseline / 4182 final), alternating before/after order for three paired rounds:

${pairedTable}

This matched-server follow-up finds Home desktop LCP +40ms (~9%), Home mobile −8ms, About desktop −24ms and About mobile +4ms. One-time split/mask/anchor initialization adds some work; these small synthetic samples cannot isolate causality or establish a field-performance improvement. No sustained scroll-time measurement loop was introduced. The desktop Home long-task proxy increase remains recorded rather than hidden. Physical-device/CPU-throttled validation remains outside this run.

The actual final JS is 111,416 bytes versus reconstructed baseline 109,225 (+2,191 bytes); gzip 33,263 versus 32,589 in the local zlib comparison. Lazy About JS 18,412 versus 17,922. Final shared CSS 67,024 bytes versus fixture 64,035; fixture scanning means that CSS difference is not attributable entirely to the refinement. Chunk details are in chunks.json. Existing route/media splitting is preserved.

## Quality, artifact and limitations

format, typecheck, lint, format:check and build passed with exit 0 (npm.cmd on this PowerShell host). Logs and checks.json are saved. git diff --check passes. The final dist file list contains no DOCX, source-assets, internal docs, tools or environment-file paths; robots.txt still disallows indexing and the existing noindex policy is unchanged.

Remaining limits: no physical Android/iOS, Safari/Firefox, live screen reader or complete WCAG certification; no heap-allocation census; exact original reference pin distance/easing unavailable; initial client screenshot files were not present in the attachment. The supplied narrative, archived images/motion reports and actual local reproductions were used. Twelve MP4s and 70 progress captures are actual browser frames; stepped capture and host scheduling prevent an FPS guarantee. Temporary capture/harness errors were corrected and do not count as site failures.
`);
const files=['src/hooks/useFloatingLabels.ts','src/pages/home/HomePage.tsx','src/pages/home/hero.css','src/pages/home/AboutSection.tsx','src/pages/home/about.css','src/pages/home/ShowcaseSection/ShowcaseCard.tsx','src/pages/home/ShowcaseSection/showcase.css','src/pages/home/ServicesSection/services.css','src/pages/about/AboutPage.tsx','src/pages/about/about.css','src/pages/services/servicesPage.css','src/pages/service-detail/serviceDetail.css','src/components/layout/Footer/footer.css'];
fs.writeFileSync(root+'10-phase-21-3-completion-report.md',`# Phase 21.3 completion report

Feasible typography, label, scroll-reveal and responsive corrections are implemented and locally verified across all six implemented routes. The existing design is preserved. No page development, Phase 22, public deployment or indexing activation occurred.

## Findings and corrections

Eight existing/requested bug groups were addressed:

1. Home hero labels: removed bottom-of-container positioning drift; labels follow measured headline fragments.
2. Home manifesto labels: replaced far-edge percentages with execution/Creating/impact word anchors while retaining the five-line desktop measure and original label copy/rotation.
3. About hero labels: anchored Planning/Production to the heading instead of the complete hero/media row. Empty SplitText clones and animated transforms are excluded from geometry.
4. Missing short-screen manifesto reveal: retained the reversible word/pill scrub in natural flow when a safe pin cannot fit; fitting layouts retain the original pin/distance. Actual Header height sets clearance.
5. Hero entrance: supported word masks restore the requested masked reveal, synchronized with existing readiness; this remains an entrance, not a scroll animation.
6. Truncated Showcase captions: text wraps without changing the card/media architecture.
7. Enlarged-text overflow: corrected specific nowrap and grid/min-content constraints in Home, About, Services, shared service detail and Footer. No global type reduction or new clipping workaround.
8. Stock caption layering: local stacking now keeps the existing disclosure above video.

One temporary implementation bug was also caught and fixed: directly observing SplitText anchors retained detached nodes on resize. The final hook observes stable containers/label wrappers and cleans up its callbacks. A readiness guard prevents first-paint sticker jumps; it does not hide overflow or remove labels.

The normal-size baseline manifesto animation already worked. Its absence was reproduced on short/non-fitting layouts, not falsely claimed to affect every normal viewport. Normal settled header overlap was not reproduced at 1440/390, but safe clearance is now explicit. Other Services/detail prose and line reveals worked in runtime samples and were preserved, not replaced with a generic fade.

## Source files modified in this phase

${files.map(p=>'- '+p).join('\n')}

These thirteen source files are separate from pre-existing Phase 21.2 changes already present in the workspace. Verification helpers, ignored baseline/browser fixtures and this documentation were also added. Fonts, palette tokens, Header/navbar source, media assets/licences, route configuration and shared animation/scroll providers were not changed.

## Verification outcome

| Area | Actual result |
| --- | --- |
| Routes | Six implemented routes audited; no reserved route treated as implemented |
| Responsive | 90 before and 90 after route/viewport combinations; no document overflow; additional final label checks at fifteen widths |
| Scroll states | 70 actual progress samples across five scrubbed text sections × desktop/phone, including reverse scroll |
| Motion | Twelve actual desktop/phone MP4 recordings; all encodes exited 0 |
| Hero entrance | 70 sampled frames, opacity/displacement reaches settled state, rotations retained |
| Header clearance | Desktop manifesto copy top 140.28px versus header bottom 73.625px throughout the sampled pin |
| Native zoom | 24 actual page-zoom checks; DPR and CSS width changed at fixed outer window; no document overflow |
| Enlarged text | 320px / 32px root: no accidental visible static heading/pill overflow; horizontal Services navigator remains intentional |
| Lifecycle | Ten six-route same-document cycles in each of Chromium and Edge; no duplicates, detached triggers, nested words or orphaned observer targets |
| Interactions | Active-pin ContactModal open/close, breakpoint resize, mobile-menu Escape and all-route reduced motion checked |
| Code quality | All five required npm scripts passed; production build and diff whitespace check passed |
| Artifact | Private-file path scan clean; pre-release indexing protection preserved |

The single existing Lenis instance/ticker integration is unchanged. No global killAll, competing animation engine or continuous React scroll-state loop. The new geometry helper measures after font/size changes, with bounded scheduled work and teardown.

## Performance

Matched gzip-server paired medians for the modified pages:

${pairedTable}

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
`);
fs.appendFileSync(root+'03-hero-floating-label-corrections.md','\nA font/geometry readiness attribute prevents unpositioned labels from painting at the default origin before their first measurement. Once positioned, normal/reduced-motion labels are visible. This fixes an observed CLS regression without using clipping.\n');
fs.appendFileSync(root+'08-reference-design-preservation.md','\nAn actual decoded frame of the archived Phase 09 implementation motion recording was inspected as a continuity aid; it is explicitly not a newly obtained original-reference recording. It is saved as verification/comparisons/archived-phase09-motion-frame.png.\n');
