import fs from 'node:fs';
const root='docs/phase-21-content-integration/';
const summary=JSON.parse(fs.readFileSync(root+'verification/performance/summary.json','utf8'));
const table='| Build | Page | CSS width | Median LCP | Median FCP | Median CLS | Requests | Resource bytes | Playing videos |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n'+summary.map(x=>`| ${x.phase} | ${x.path} | ${x.width} | ${x.lcp} ms | ${x.fcp} ms | ${x.cls.toFixed(8)} | ${x.requests} | ${x.bytes.toLocaleString('en-US')} | ${x.playing} |`).join('\n');
const tech=`# Responsive, performance and accessibility verification

Controlled local production preview: http://127.0.0.1:4179, Chromium 1255 on Windows, 15 December 2026. No public deployment. Evidence files are relative to this directory.

## Responsive and native zoom

Both modified pages were scrolled through their sections at all fifteen requested sizes: 1920×1080, 1440×900, 1280×800, 1024×768, 992×800, 991×800, 768×1024, 767×844, 480×844, 479×844, 430×932, 390×844, 375×812, 320×568 and 568×320. Four other implemented routes were sampled at 1440×900 and 390×844. The 38 route/viewport records contain no horizontal overflow, one H1 and one Footer each. After correcting the added About link's inherited font size, all fifteen Home widths were checked again; link text stays 16px with no overflow. See verification/regressions/responsive.json and draft-and-final-reflow.json. No global overflow clipping was added.

Genuine Chrome page zoom succeeded with device emulation cleared. At a fixed outerWidth of 780, zoom 100/125/150/200% changed devicePixelRatio to 1/1.25/1.5/2 and innerWidth to 764/611/509/382. visualViewport.scale remained 1. Both Home and About reflowed without horizontal overflow. This is native page zoom, not CSS zoom, viewport resizing or pinch scaling. See native-zoom.json. The selected settings label alone was not used as evidence. Earlier phase zoom limitations are not repeated as successful measurements.

## Accessibility and interaction

One primary H1, meaningful H2/H3 hierarchy, semantic ordered process list, image alternatives from the existing registry and decorative aria-hidden SVG were checked. All eight new panel elements are opacity 1 under reduced motion; Home has zero video elements in that mode. New sections have no continuous motion or pinning. Cream hero text over a 64% black scrim keeps even a white underlying pixel near #5c5c5c, yielding approximately 6.2:1 contrast for #fdf8f5. Existing header regional text remains over cream. Actual frames were visually checked.

Explicit hero pause survives scrolling away/back; offscreen, contact overlay, mobile menu and document visibility pauses were verified. Foreground return resumes unless explicitly paused. Audience dialog opens, Escape closes and releases the lock. FAQ opens one item. Native focused-button Space activation advanced Quality to Safety; touch advanced the execution deck as well. An earlier synthetic Enter sequence did not produce a default activation and is retained as an inconclusive harness attempt, not a keyboard pass. See keyboard-final.json and keyboard-touch-visibility.json.

Existing service-stage controls selected exhibition stage 02 and activation stage 03. Contact CTA preselected SRV-03. A local draft name survived cross-route SRV-01→SRV-03 conflict and explicit switch. Mobile menu paused the hero and Escape closed it. Current form remains draft/email preparation; no submission was sent.

These are targeted DOM, visual and interaction checks, not a claim of complete WCAG conformance. Safari/Firefox, physical devices and live screen-reader testing were not performed. Automated zoom covered a narrow physical window rather than every OS/window combination. Focus appearance and inherited dialog architecture remain unchanged; a complete assistive-technology audit remains a release task.

## Performance

Three cold cache-cleared production loads per page/device before and after; 2.6-second observation window, unthrottled loopback. Mobile is viewport/device emulation, not real mobile hardware. Resource bytes exclude navigation HTML and represent Resource Timing transferSize, not a network packet capture. These synthetic results are not real-user metrics or Lighthouse scores.

${table}

Home's final recorded LCP element is the priority hero poster; About's is the conceptual portal image. Exact candidates are retained in performance/before.json, after.json and summary.json. One Home video and zero About videos played during initial observation. No extra hero media source was added. Small median variation does not establish a causal speed improvement; no material regression was observed. Deferred below-fold process imagery reuses existing responsive assets and adds no initial request count in these runs.

Build sizes: application JS 108.23→109.22 kB (gzip 32.46→32.75); shared CSS 65.41→66.38 kB; lazy About JS 13.17→17.92 kB (gzip 4.45→5.51); About CSS 8.21→10.00 kB (gzip 2.25→2.63). About remains lazy; Home does not load the new About route content. Existing service-detail chunks remain approximately 10.05/20.78/21.28 kB. See performance/chunks.json and regressions/build.log for actual artifact filenames and bytes.

## Lifecycle, errors and artifact

Ten complete same-document six-route cycles were checked with a persistent runtime token and direct census of the shared production ScrollTrigger module: 60 transitions, no duplicate trigger IDs, detached trigger elements, stale dialogs or locks. First/tenth counts are stable: Home 8, About 22, Services 18, Events 14, Exhibitions 11, Activations 12. See trigger-lifecycle.json. The initial attempt sampled the preloader lock too early; the final retest waits for completion and replaces that census. A separate 60-transition DOM/media sweep is in lifecycle.json.

The responsive/interactions run recorded zero Runtime.exceptionThrown events. Its 12 Network.loadingFailed events are explicitly canceled Media requests (ERR_ABORTED) during route/source/reduced-motion teardown; no non-canceled failure is represented as a pass. Decoded-image checks found no broken images in the samples. No memory-heap or observer-count claim is made.

All required npm scripts exited 0: format, typecheck, lint, format:check and build. On this PowerShell host npm.cmd was used because the npm.ps1 execution policy blocks the wrapper. Logs and checks.json contain the actual results. git diff --check passed. Final dist has 148 files, no source DOCX, internal docs, source-assets, tools, environment files or licence-proof directories. robots.txt retains Disallow: / and page metadata retains noindex, nofollow.

Full Home/About layouts are in verification/desktop and mobile; before/after sections and header snapshots in before/after; genuine paired captures in comparisons; actual screen-frame scroll recordings in animations. Recordings use CDP timestamps encoded to H.264; they are stepped browser scrolling, not invented animation boards or exact frame-rate benchmarks. A local recording encoder path error was corrected and all three final encodes exited 0.
`;
fs.writeFileSync(root+'13-responsive-performance-and-accessibility.md',tech);
const audit=fs.readFileSync(root+'01-final-client-requirements-audit.md','utf8');
const matrix=audit.slice(audit.indexOf('| Original requirement'),audit.indexOf('\n\nVerified facts'));
const report=`# Phase 21.2 completion report

Implementation and local verification are complete for the authorized Home/About refinement. Client-content-blocked items remain open. No public deployment, indexing activation, extra main navigation page, Work implementation, ContactModal expansion or Phase 22 development occurred.

## A. Requirement coverage

${matrix}

## B. Homepage

The original headline and animated scope pills now sit over one locally optimized responsive video with a readability scrim. The original header clearance remains cream. Priority posters, mobile/desktop source choice, muted inline playback, error/rejected-autoplay fallback, offscreen/overlay/document pause, explicit pause persistence and reduced-motion poster behavior are preserved. Stock footage is disclosed and the pause control clears the marquee transition.

The pinned About manifesto, word reveal, annotations and natural reduced-motion fallback remain; More about us links to /about. The eight-service DrawSVG path, media medallions, scope labels and node motion remain; Explore all services links to /services. The existing Showcase remains illustrative rather than being relabeled Featured Projects. The unchanged five-card fan now explicitly says Why choose us while retaining Good Ideas. Great Execution. Creativity, Quality, Safety, Timely Delivery and End-to-End Execution remain client-grounded. The eight-question FAQ and shared orange Footer/contact CTA remain.

FeaturedProject and ClientTestimonial models and empty data integration points exist in src/data/clientProof.ts. No cards or quotes render because genuine client records and permission are absent. Readiness is complete; the actual Featured Projects and Testimonials requirements are Client Content Required.

## C. About

The verified business/region introduction and conceptual portal remain. The existing narrative now explicitly presents Our story with It starts with an idea, using the documented creative planning, production and on-ground execution purpose. No chronological facts are invented. The original orange narrative path and conference/production photos remain.

Purpose in action adds two mission/vision panels, explicitly labeled proposed and subject to client approval. Our approach labels the preserved From drawing to show floor philosophy; sticky showtime questions still support planning detail. How we make it happen adds Concept Planning, Designing, Production, Execution and Final Delivery as an adaptable five-stage process. Alternating licensed photos, stage numbers, scoped DrawSVG and reversible panel entrances follow the existing palette/type system; phone and short layouts remain in natural flow. Captions distinguish illustrative production environments from actual company milestones.

The stage-rig photograph was visually verified as production preparation/equipment. Genuine Hype Co. BTS remains a client dependency. Existing audience dialogs, gallery pause, capabilities/contact CTA and shared Footer remain. No fictitious staff or founder photograph was added.

## D. Navbar

Header source, navigation configuration, centered logo, four pills, regional text, desktop/mobile structure and magnetic CTA are unchanged. Before/after captured header HTML and geometry are identical on Home/About at 1440 and 390 widths. Comparison boards pair genuine captured frames. No main pages were added. The reserved /contact constant is documented as superseded and retained for final integration; no routing mutation was needed.

## E. Future work

Phase 27: implement /work with Corporate events, Exhibitions, Weddings, Brand activations and Concerts; integrate event photos, videos and genuine BTS with filters, editorial project cards, accessible lightbox, video controls and approved details. Required client inputs: real titles, categories, brief/scope, actual involvement, media originals, rights/releases and explicit publication permission; location/date/client/results only where verified. No stock masquerading as portfolio. See report 11.

Phase 28: expand the existing global Let's Talk modal with Contact Us/Get a Quote modes. Retain verified phone/email and draft protection; add optional event type/date/venue/audience/budget and contact requirements with accessible validation. Exact office address/map pin, authorized endpoint/recipient, privacy/retention and map-consent decisions remain required. No invented prices, instant-quote promise, automatic submission or separate Contact/Quote routes. See report 12.

Four main pages and eight canonical service-detail routes remain the final plan. Three service detail pages are currently implemented; SRV-04–08 remain scheduled for their own phases. /work is still reserved and is not presented as complete.

## F. Technical verification

- All fifteen required Home/About viewports passed sampled section reflow checks; the four other implemented routes passed desktop/mobile checks. Final About-link typography was retested at fifteen widths.
- Genuine native zoom 100/125/150/200% verified with objective DPR and CSS viewport changes at fixed outer window width. Both pages showed no horizontal overflow.
- One H1/Footer per route; reduced-motion content visible; explicit/offscreen/overlay/document media pause verified; keyboard Space and touch card input passed. Full WCAG/physical-device/screen-reader conformance is not claimed.
- Ten six-route same-document cycles passed with stable trigger counts, no duplicates, detached triggers, stale dialogs or locks. Exhibition/activation stages, contact preselection, draft conflict/switch, FAQ, audience dialog and mobile menu were checked.
- All five required code-quality scripts and production build passed. Final 148-file artifact contains no private source documents/internal docs and retains indexing protection.

${table}

Three cold runs per target on an unthrottled loopback preview; mobile is emulated, not a field result. Exact LCP candidates, bytes and chunks are archived. No material LCP regression was observed. Shared app JS is 109.22 kB, lazy About JS 17.92 kB. Twelve canceled media teardown requests are recorded separately from genuine failures; the sampled run has zero runtime exceptions. Native keyboard Enter simulation was inconclusive; a focused-button Space retest objectively advanced the deck. See report 13 for methods, logs and limits.

Before/after and full-layout captures, paired comparison boards and three actual motion recordings are saved under verification. No fabricated visuals or Lighthouse scores. Source/media licence records and all previous phase docs are preserved. Fifteen optional standalone 3D assets remain deferred with existing photographic/composite alternatives; no generation completion or current quota condition is claimed.

## G. Outstanding approvals and inputs

1. Genuine chronological company history and any biography for publication.
2. Proposed mission, vision, story and detailed process copy approval.
3. Genuine project data/media, permitted client credits and portfolio publication rights.
4. Exact testimonial wording, attribution and publication permission.
5. Genuine company BTS imagery and releases.
6. Optional fifteen standalone 3D renders; existing alternatives remain usable.
7. Verified office street address and map pin; Google Maps/privacy approval.
8. Authorized contact submission provider/recipient plus privacy, consent and retention information.
9. Public domain/release approvals and broader physical-device/assistive-technology QA.

Stop at Phase 21.2. Phase 22 — MICE & Corporate Travel requires explicit subsequent approval.
`;
fs.writeFileSync(root+'15-phase-21-2-completion-report.md',report);
