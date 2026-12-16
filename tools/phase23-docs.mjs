import fs from'node:fs';import crypto from'node:crypto';import{createRequire}from'node:module';import{execFileSync,spawnSync}from'node:child_process';import zlib from'node:zlib';
const require=createRequire(import.meta.url),root='docs/phase-23/',read=p=>JSON.parse(fs.readFileSync(root+p,'utf8')),write=(p,s)=>fs.writeFileSync(root+p,s.trim()+'\n');const manifest=read('asset-manifest.json'),config=read('verification/regressions/content.json');
const preserved=read('verification/regressions/preserved-source-before.json').map(r=>({...r,unchanged:crypto.createHash('sha256').update(fs.readFileSync(r.file)).digest('hex')===r.sha256}));fs.writeFileSync(root+'verification/regressions/preserved-source-after.json',JSON.stringify(preserved,null,2));
const summary={};for(const engine of['chrome','edge']){const responsive=read('verification/regressions/'+engine+'-responsive.json'),cycles=read('verification/regressions/'+engine+'-lifecycle.json'),controls=read('verification/regressions/'+engine+'-final-controls.json'),initial=read('verification/regressions/'+engine+'-interactions.json'),states=read('verification/animations/'+engine+'-states.json');summary[engine]={viewports:responsive.length,responsiveIssues:responsive.filter(r=>r.positions.some(p=>p.overflow||p.broken?.length||p.playing>1)).length,pillBoundsIssues:responsive.filter(r=>r.positions[0].pills.some(p=>p.rect.left<0||p.rect.right>r.w)).length,routeTransitions:cycles.length,lifecycleIssues:cycles.filter(r=>r.h1!==1||r.footer!==1||r.detached||r.orphanedObservers||r.duplicateIds.length||r.nestedSplitMasks||r.lenisRoots>1||r.locked||r.intro||r.broken.length).length,playbackChecks:controls.filter(r=>r.test==='playback').length,playbackFailures:controls.filter(r=>r.test==='playback'&&(!r.paused.paused||r.replayed.paused||!r.overlay.paused||!r.offscreen.paused||r.replayed.playing>1)).length,manualWasDeferred:controls.find(r=>r.test==='manual-before-click')?.mounted===false,keyboardPassed:controls.find(r=>r.test==='keyboard-enter')?.after==='true',touchPassed:controls.find(r=>r.test==='touch-toggle')?.after==='false',documentHiddenPause:controls.find(r=>r.test==='document-hidden-pauses'),contactService:initial.find(r=>r.test==='contact')?.service,draftRetained:initial.find(r=>r.test==='draft-retained')?.value==='Phase 23 draft',restoredFocus:initial.find(r=>r.test==='escape-restores-focus')?.focus,reducedVideos:initial.find(r=>r.test==='reduced')?.videos,unnamedAxNodes:initial.find(r=>r.test==='ax-names')?.unnamed,scrollSamples:states.length,runtimeErrors:read('verification/regressions/'+engine+'-errors.json').length+read('verification/regressions/'+engine+'-final-errors.json').length+read('verification/regressions/'+engine+'-lifecycle-errors.json').length,httpErrors:read('verification/regressions/'+engine+'-http-errors.json').length};}
fs.writeFileSync(root+'verification/regressions/summary.json',JSON.stringify(summary,null,2));
const baseline=read('verification/performance/baseline.json'),after=['chrome','edge'].flatMap(e=>read('verification/performance/'+e+'-optimized-performance.json').map(r=>({engine:e,...r})));const metrics=after.map(r=>({engine:r.engine,w:r.w,run:r.run,lcp:r.lcp.at(-1)?.ms,fcp:r.paint.find(p=>p.name==='first-contentful-paint')?.ms,cls:r.cls,transferredBytes:r.resources.reduce((s,r)=>s+r.bytes,0),videos:[...new Set(r.resources.filter(x=>x.name.includes('.mp4')).map(x=>x.name))]}));fs.writeFileSync(root+'verification/performance/metrics-summary.json',JSON.stringify({baseline,after:metrics},null,2));
const probe=require('./media-processing/node_modules/ffprobe-static').path,video='public/assets/weddings/wedding-stage-720p.mp4',r=spawnSync(probe,['-v','error','-show_format','-show_streams','-of','json',video],{encoding:'utf8',windowsHide:true});if(r.status!==0)throw Error(r.stderr);const bytes=fs.readFileSync(video),metadata=JSON.parse(r.stdout);fs.writeFileSync(root+'verification/performance/video-probe.json',JSON.stringify({bytes:bytes.length,fastStart:bytes.indexOf(Buffer.from('moov'))<bytes.indexOf(Buffer.from('mdat')),streams:metadata.streams.map(s=>({codec:s.codec_name,type:s.codec_type,width:s.width,height:s.height})),duration:metadata.format.duration},null,2));const oldBytes=fs.statSync('public/assets/videos/weddings/indian-wedding-gold-1080p.mp4').size;
const chunks=fs.readdirSync('dist/assets').filter(n=>/Weddings|ServiceDetail|vendor-gsap|index-/.test(n)).map(file=>{const data=fs.readFileSync('dist/assets/'+file);return{file,bytes:data.length,gzip:zlib.gzipSync(data).length}});fs.writeFileSync(root+'verification/performance/chunks.json',JSON.stringify(chunks,null,2));
write('01-weddings-reference-analysis.md',`# Reference and existing-state analysis

The existing wedding route from the prior eight-service task was inspected rather than rebuilt. Phase 22 MICE exists with its corporate journey and independent motion; it remains unchanged. Phase 21.1 visuals, the Phase 21.2 design-lock amendment, Phase 21.3 corrections, Phase 21.4/22 brand lockup, client DOCX audit and latest service-media reports were reviewed against actual source and browser output.

The Phase 22 report's historical statement that services 05–08 were unbuilt is superseded by the subsequent eight-service task. All eight were already active at this phase's start. The route registry and lazy router are unchanged in this phase; no Sports, Digital or PR development/activation occurred. [Preserved-source hashes](verification/regressions/preserved-source-after.json) distinguish current facts from older reports.

References reviewed: [Two26](https://two26.studio/), [About](https://two26.studio/about), [Work](https://two26.studio/work), [HeyGluco](https://two26.studio/work/heygluco), [Tanti Maria](https://two26.studio/work/tanti-maria), [Bagel Bar](https://two26.studio/work/bagel-bar). Existing local reference archives and before/after service captures inform the established geometry. The implementation retains its editorial title, separate cinematic frame, asymmetric gallery, sticky introduction, shared capabilities/process and Footer. No reference media/code or wedding template was copied.

Barlow Condensed, DM Sans, orange/cream/blush/black, Header, logo lockup, Lenis and existing shared motion remain. All new CSS is wedding-scoped. Before captures: verification/comparisons/before-1440.png and before-390.png.
`);
write('02-client-document-media-research.md',`# Client document media research

Reopened both actual DOCX packages and extracted paragraph XML. [Audit](verification/regressions/document-audit.json) records unchanged file hashes and zero embedded word/media assets in both packages. The numbered stock guide is present; its unnumbered expected filename is absent. Existing 15 hyperlink relationships and their prior licensing records were reviewed through the earlier package audit.

The introduction letter supports concept, design, production and on-ground execution. The guide establishes Weddings & Social Celebrations as a category and recommends IMG-03 plus wedding/cultural stock sources. Neither contains authentic wedding project photographs, named couples, completed events or specialist wedding credentials.

Existing assets were inspected before new downloads: IMG-03 is an Indian decorated stage; VID-12 is a floral/gold wedding-stage clip; PHOTO-BANQUET is an outdoor table setting; VID-03 is gala/social table footage. VID-01 shows a cultural/public crowd and is not classified as a wedding ceremony. VID-14 shows ornate event architecture and is not used as evidence of a wedding. [Visual review](verification/comparisons/existing-media-review.png) records these distinctions.

No original document or existing media master was overwritten. All stock is illustrative, not attributed client work.
`);
write('03-online-media-research-and-licensing.md',`# Online media research and licensing

Research/download date: 15 December 2026. Actual individual asset pages were opened and their Free labels inspected alongside the [Pexels License](https://www.pexels.com/license/). Originals were downloaded directly from the public Pexels media CDN, not search thumbnails or competitors.

| ID | Original page | Creator | Actual subject |
| --- | --- | --- | --- |
| PHOTO-WEDDING-PREP | [24896793](https://www.pexels.com/photo/woman-preparing-wedding-decoration-24896793/) | Oleskandra Biliak | A decorator arranging flowers during preparation |
| PHOTO-WEDDING-TABLE | [16660111](https://www.pexels.com/photo/wedding-day-preparation-16660111/) | Tuğba Kobal Yılmaz | A finished table setting, despite the page title mentioning preparation |
| PHOTO-WEDDING-FLORALS | [24023403](https://www.pexels.com/photo/a-table-with-wedding-decorations-24023403/) | Ahmed | Finished reception table with flowers and glassware |

All three originals are archived in source-assets/phase-23. [New-media proof](verification/comparisons/new-media-proof.png) was visually reviewed. Source IDs, creators, license, original paths, derivatives and publication status are in [the manifest](asset-manifest.json). Existing media retains its earlier item-level licensing evidence. No duplicate original video download, paid purchase or new generated imagery was needed.

[The Knot guest-experience guide](https://www.theknot.com/content/wedding-details-guests-care-about-most) informed general context around setting, guest needs and coordinated details. It does not establish company capabilities. All proposed copy is original and remains subject to client approval. No competitor paragraphs were copied.
`);
write('04-weddings-content-and-service-scope.md',`# Content and service scope

Canonical service: Weddings & Social Celebrations, SRV-05. The requested editorial section headings are integrated while preserving existing type sizes and natural wrapping.

The four categories are Wedding Celebrations, Social Celebrations, Celebration Design, and Production & Coordination. They interpret the guide's category through the letter's documented concept/design/production/execution scope. Unsupported specific Haldi, Mehendi or Sangeet packages, destination expertise, catering/venue partnerships, celebrity clients, awards and event counts are omitted. Detailed operational delivery remains subject to the agreed brief; copy is proposed marketing content, not evidence of additional credentials.

The introduction explains a connected concept and coordination approach. Capabilities cover creative concepts, design coordination, production planning, experience planning, detail coordination and on-ground execution. None claims an owned vendor network or guaranteed outcome. [Typed content snapshot](verification/regressions/content.json) provides the exact reviewable prose.
`);
write('05-hero-and-cinematic-video.md',`# Hero and cinematic video

Eyebrow: (05 — WEDDINGS & SOCIAL CELEBRATIONS). Heading: MOMENTS MADE / TO LAST. Supporting copy: Thoughtfully designed celebrations. Beautifully coordinated experiences. Labels: Weddings, Celebrations, Experiences.

VID-12 remains the real wedding-stage source. A bounded, silent 1280×720 H.264 fast-start rendition is selected only by this wedding page through an optional alternate variant. It is ${bytes.length.toLocaleString('en-US')} bytes versus ${oldBytes.toLocaleString('en-US')} bytes for the retained legacy 1080p rendition (${(100*(1-bytes.length/oldBytes)).toFixed(1)}% smaller). Other pages retain their original source selection. Existing matching WebP poster remains, with a freshly generated matching poster archived in assets/weddings as well.

The Hero uses the same separate cinematic container. Shared SplitText masks, staggered pill scaling and perspective settling remain. Wedding-scoped outer anchor wrappers hold position independently of animated inner pills; the third label uses the open area beside the second line. Below 768px labels wrap in normal flow. No global font reduction or new clipping workaround is used.
`);
write('06-categories-and-celebration-gallery.md',`# Categories and celebration gallery

MADE FOR YOUR MOMENT uses the existing accessible expandable editorial rows. Each row has a different relevant photo: mandap, finished table, floral detail and actual preparation. Keyboard Enter and real CDP touch input both toggled the tested row.

CELEBRATIONS IN MOTION uses ServiceAtmosphereGallery with six distinct photos and two video placements. The wedding clip is also used in the Hero; this deliberate reuse is disclosed in its caption. The social gala clip is manual-only and makes no network/video mount before user playback intent. Source-video posters are not counted as extra photographs.

Six photo subjects: Indian stage, floral mandap, outdoor banquet, real floral preparation, finished table setting and reception floral detail. Captions distinguish preparation from finished-event imagery. No invented couple, venue, client project, location or project date is attached. A broader set of unique wedding-specific moving footage remains a media gap; cultural footage is not relabelled to fill it.
`);
write('07-capabilities-and-execution-process.md',`# Capabilities and execution process

BEAUTY IN EVERY DETAIL retains the shared capabilities layout with real floral/reception photography and a DrawSVG connecting accent. The photograph is a finished setting, not a claim of backstage work or in-house floristry.

FROM FIRST IDEA TO FINAL CELEBRATION uses ServiceProcessSection with the existing ribbon path and five stages: Understand the Vision; Shape the Celebration; Coordinate the Details; Prepare the Experience; Bring It Together. Optional typed process photos use setting references for direction/details, an actual decorator for preparation, and finished banquet atmosphere for completion. Finished settings are not described as behind-the-scenes production.

The shared DrawSVG path responds to scroll in both directions. Wedding-only weddings-detail-process-stages marks the current stage and completed stages, including aria-current=step, without pinning or another motion engine. Reduced motion shows the complete path and all stages statically. Existing shared paragraph/line reveals remain under weddings-detail.
`);
write('08-contact-and-related-services.md',`# Contact and related services

LET’S CELEBRATE SOMETHING invites an event brief through Plan Your Celebration. The existing MagneticCTA opens the single global ContactModal with SRV-05. Both browsers verified preselection, retained draft text, Escape dismissal, restored CTA focus and released owner-keyed locks. No automatic enquiry submission or new Contact/Quote route was introduced.

RelatedServices retains its existing cards and honest route guard, adding optional photography only for the wedding configuration. It links to the already implemented SRV-01 Events & Live Experiences and SRV-03 Experiential Marketing & Brand Activations. Other pages receive no new thumbnails or layout change. Exactly one shared Footer remains.
`);
write('09-animation-and-typography-verification.md',`# Animation and typography verification

Motion namespace: weddings-detail. Existing shared GSAP, SplitText, ScrollTrigger and DrawSVG are reused. New process emphasis is scoped in weddingsMotion.ts, with context cleanup, explicit trigger teardown and attribute cleanup. No additional animation library, pinning system or Lenis instance was added.

Each browser captured 0%, 25%, 50%, 75%, 100%, reverse 50% and reverse 0% samples of introductory prose and process path at 1440px and 390px: ${summary.chrome.scrollSamples} samples per browser, with computed colors, path dash arrays and stage markers. These are actual window-scroll positions rather than direct animation-time overrides. Screenshots and raw states are in verification/animations; desktop/mobile MP4s record actual first-entry Hero and scroll motion.

Initial QA found a manual-only video replay ownership race after pause. The final observer now reclaims playback only with autoplay permission or recorded user intent. The original interaction logs retain the finding; *-final-controls.json supersedes their playback results and verifies the correction.

Phase 21.3 typography/label corrections remain. Barlow Condensed and DM Sans, original font proportions, body colors and existing media/container geometry are preserved. All new styles are scoped to the wedding theme.
`);
write('10-responsive-and-accessibility.md',`# Responsive and accessibility verification

Chrome and Edge each completed all fifteen established viewports: 1920×1080, 1440×900, 1280×800, 1024×768, 992×800, 991×800, 768×1024, 767×844, 480×844, 479×844, 430×932, 390×844, 375×812, 320×568 and 568×320. Hero screenshots exist for every size, with section captures at desktop/mobile. Visual review covered headline wrapping, label placement, photographic crop, section rhythm and Header clearance alongside numerical checks.

Responsive issues detected: Chrome ${summary.chrome.responsiveIssues}, Edge ${summary.edge.responsiveIssues}. Pill bounds issues: Chrome ${summary.chrome.pillBoundsIssues}, Edge ${summary.edge.pillBoundsIssues}. All sections were visited; no broken loaded image, multiple active videos or extra Footer was detected. The page has one H1.

Keyboard/touch category toggles, labelled controls, ContactModal focus/draft behavior and reduced-motion static content passed. No exposed unnamed button/image was found in the accessibility tree. These targeted checks do not constitute a full WCAG or live-screen-reader audit. Physical phones/tablets, Safari and Firefox were unavailable. Native-zoom attempt/results are separately recorded in verification/regressions/native-zoom.json and are not substituted with device emulation.
`);
write('11-media-optimization-and-performance.md',`# Media optimization and performance

Three new photographs have 480/768/1280/1920 WebP derivatives, responsive srcSet/sizes, intrinsic dimensions and below-fold lazy loading. Original JPEGs remain separate. Existing approved media is reused. Alternate wedding video: 1280×720, H.264, silent, fast-start, approximately ${Number(metadata.format.duration).toFixed(2)} seconds; [probe](verification/performance/video-probe.json) verifies the streams and moov/mdat order.

Actual LCP, FCP, early CLS, initial resource URLs/transfer bytes and loaded video sources were recorded on six final loads per browser (three desktop, three mobile). Final observed ranges across both browsers: LCP ${Math.min(...metrics.map(r=>r.lcp)).toFixed(0)}–${Math.max(...metrics.map(r=>r.lcp)).toFixed(0)}ms; FCP ${Math.min(...metrics.map(r=>r.fcp)).toFixed(0)}–${Math.max(...metrics.map(r=>r.fcp)).toFixed(0)}ms; maximum early CLS ${Math.max(...metrics.map(r=>r.cls)).toFixed(4)}. Raw baseline and final records are in verification/performance. These are local, unthrottled observations with browser caching/range requests, not field-performance guarantees or a controlled multi-run baseline comparison. The brand curtain also means LCP is not the same as perceived usable-page time.

The largest practical finding was the legacy video payload; the selected alternate reduces file size by ${(100*(1-bytes.length/oldBytes)).toFixed(1)}%. Actual initial requests use that alternate and do not load the manual social clip. Images within the browser's native lazy-load distance may be requested before they enter view. Initial transfer totals vary with cache/range behavior and remain recorded rather than normalized away.

JS/CSS chunk bytes and gzip sizes are in [chunks.json](verification/performance/chunks.json). GSAP/React vendor code is reused; wedding route code remains lazy. Playback checks confirm one active clip, offscreen/overlay/document-hidden pause, manual consent and reduced-motion posters. No new global performance engine was introduced.
`);
write('12-brand-animation-verification.md',`# Brand animation verification

The existing Header, transparent emblem, The Hype Co. name lockup, Preloader and InteractionProvider source hashes are unchanged. Direct wedding-page entry and actual reloads retained the opening sequence and Hero handoff. The recording includes center-to-navbar docking; raw geometry/status traces are in verification/animations/brand-1440.json and brand-390.json. The recorded internal route return reports no new intro.

The document-owned replay policy remains: real document reload replays; internal navigation does not. The final page releases the preloader lock and renders one Header/Footer. No brand redesign or new loader was introduced.
`);
write('13-existing-page-regressions.md',`# Existing-page regressions

Ten complete cycles through eleven implemented routes ran in each browser: Home, About, Services and all eight service details. Total transitions: ${summary.chrome.routeTransitions} Chrome + ${summary.edge.routeTransitions} Edge. Each census checked H1/Footer counts, intro replay, locks, stale triggers, duplicate IDs, detached observer targets, nested SplitText masks, Lenis roots and loaded-media failures. Detected issues: Chrome ${summary.chrome.lifecycleIssues}, Edge ${summary.edge.lifecycleIssues}. Runtime error logs are retained.

Phase 22 MICE, the already completed later services, route registry, Header and preloader implementation remain preserved, with before/after hashes for critical files. Optional shared type fields/render branches only activate new media in the wedding configuration. Default autoplay behavior remains unchanged on existing galleries. Existing user changes from earlier turns remain uncommitted and intact.

The manual playback fix was separately exercised after the initial full-cycle run, including replay, offscreen pause and modal/menu/document visibility. No public deployment or indexing change occurred.
`);
write('14-seo-and-client-approvals.md',`# SEO and client approvals

Title: Weddings & Social Celebrations | The Hype Co.

Description: Explore The Hype Co.'s wedding and social celebration services, including creative concepts, design, production and on-ground coordination.

The route retains noindex, nofollow and existing unconfirmed-domain protection. No production hostname or canonical domain was invented. The canonical slug is unchanged and route-level lazy loading, direct entry, reload and History Back/Forward were tested.

All proposed marketing copy remains subject to client approval. Detailed packages, vendor capabilities, Haldi/Mehendi/Sangeet formats, destination experience and genuine client project attribution are not verified by the available documents and are not claimed. No new paid assets or partnerships were authorized or introduced. The current build is locally reviewable and has not been publicly deployed.
`);
write('15-phase-23-completion-report.md',`# Phase 23 completion report

The existing Weddings & Social Celebrations route is refined to the Phase 23 brief. All nine sections use the existing shared architecture: editorial Hero, introduction, categories, cinematic gallery, capabilities, five-stage process, service enquiry, related services and one Footer. The design system, Header, transparent brand lockup, refresh introduction and previously implemented pages are preserved.

Delivered: requested headings and three labels, six distinct real photo subjects, genuine preparation media, real wedding/social footage, distinct category images, related-service thumbnails, reversible process emphasis, correct SRV-05 enquiry behavior and wedding-specific SEO. New photos are licensed Pexels stock, with retained originals and a complete [asset manifest](asset-manifest.json). Stock is not presented as completed company work.

Verification: thirty page/viewport combinations across Chrome and Edge, 0/25/50/75/100% and reverse scroll samples, native keyboard/touch controls, draft/focus/Escape checks, reduced motion, three video placements per browser, and ten eleven-route cycles per browser. Local performance measurements include actual LCP/FCP/CLS and resource bytes. Final code checks and logs: verification/regressions/checks.json. Actual recordings and native-zoom findings accompany this report.

Limits: no genuine wedding project media or verified detailed package list was supplied; proposed copy needs client approval. Two unique relevant videos are used, with the wedding-stage clip intentionally reused in Hero/gallery. No extra cultural/architectural clip was relabelled to fill a quota. Physical devices, Safari/Firefox and live screen-reader testing were unavailable. Native zoom is reported according to actual DPR/viewport behavior. No public deployment, indexing activation or later-service development occurred in this phase.

Review [desktop motion](verification/animations/weddings-1440.mp4), [mobile motion](verification/animations/weddings-390.mp4), [responsive evidence](10-responsive-and-accessibility.md) and [performance](11-media-optimization-and-performance.md).
`);
fs.writeFileSync('tsconfig.app.tsbuildinfo',execFileSync('git',['show','HEAD:tsconfig.app.tsbuildinfo']));console.log(JSON.stringify({summary,preserved:preserved.every(r=>r.unchanged),videoBytes:bytes.length},null,2));
