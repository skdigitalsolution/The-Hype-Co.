import fs from'node:fs';
const root='docs/phase-26/';const summary=JSON.parse(fs.readFileSync(root+'verification/regressions/summary.json'));
const brief=fs.readFileSync('C:/Users/Home/.codex/attachments/1efb192e-d3e1-4238-9e6f-c5d052b8c1ff/Pasted text.txt','utf8');const headings=[...brief.matchAll(/^## (\d+)\. (.+)$/gm)].map(m=>({number:Number(m[1]),title:m[2].trim()}));
const partial=new Map([[1,'Technical page delivered; detailed scope/copy/publication approvals and test limits remain.'],[9,'Five distinct stills and existing VID-15 in Hero/gallery; no second unique interview video acquired.'],[10,'Industry context researched; client has not supplied a detailed PR deliverable list.'],[15,'Four confirmed broad business disciplines are applied to PR briefs; specific press-service packages require confirmation.'],[20,'Broad documented concept/design/production/execution scope only; proposed detailed copy awaits approval.'],[23,'Five-stage explanatory workflow is proposed, not a confirmed formal company methodology.'],[32,'All eight implementations audited; client/media/verification gaps remain, especially Phase 25.'],[41,'Chrome/Edge installed headless browsers and native zoom checked; physical devices, Safari/Firefox unavailable.'],[42,'Actual recordings and intermediate/reverse samples retained; not every animation frame exhaustively audited.'],[43,'Automated semantics/names/keyboard/focus/reduced-motion samples; no live screen reader or complete contrast audit.'],[44,'Five-by-five local synthetic production measurements; no throttled/mobile hardware or RUM results.'],[45,'220 route transitions and targeted interactions passed; not an exhaustive memory/accessibility or all-media-request proof.'],[49,'Implemented acceptance behaviors verified; client approvals and stated media/test limitations remain.']]);
const perf=summary.performance.map(p=>`| ${p.w===1440?'Desktop':'Mobile viewport'} | ${p.runs} | ${p.lcp.min}–${p.lcp.max} | ${p.fcp.min}–${p.fcp.max} | ${p.cls.min.toFixed(6)}–${p.cls.max.toFixed(6)} | ${p.bytes.min}–${p.bytes.max} | ${p.requests.min}–${p.requests.max} |`).join('\n');
const text=`# Phase 26 completion report

**Technical implementation complete. Overall brief status: Partially Completed pending client approvals and the stated media/test limitations.**

Canonical route: \`/services/pr-media-engagement\` — SRV-08, PR & Media Engagement. Refined the existing lazy route and baseline module; no duplicate route or new application. No public deployment/indexing, ContactModal expansion, Work development or Phase 27 work.

## Delivered section sequence

1. MAKE YOUR / MESSAGE HEARD. — full canonical name, PR/Media/Engagement labels and separate press-interaction cinema frame.
2. EVERY MESSAGE / MATTERS. — sticky editorial introduction and outdoor interview photography.
3. CONNECT. / COMMUNICATE. — four expandable coordination disciplines with distinct relevant thumbnails.
4. IN THE / SPOTLIGHT. — six asymmetric media slots: one video placement and five distinct real photo subjects.
5. BEHIND EVERY / CONVERSATION. — six source-grounded coordination topics, real camera-production photo and functional SVG paths.
6. FROM MESSAGE / TO MOMENT. — five illustrated stages, progressive DrawSVG arc and reversible milestone state.
7. LET’S START / THE CONVERSATION. — existing magnetic CTA/global contact preselected to SRV-08.
8. Related Digital, Brand Activations and Events pages with 16:9 thumbnails, followed by exactly one shared Footer.

Services Overview retains 08 PR & Media, canonical accessible name, sticky navigator/capsules/media/motion and existing link. New interview photograph pairs with existing press footage and an accurate stock disclosure. Shared Header, Footer, preloader and ContactModal are preserved. SRV-07 source hashes match the pre-edit snapshot.

## Research, assets and source-grounded copy

Both actual DOCX packages were re-inspected, including document XML, relationships and media entries. Neither contains embedded photographs/videos. The stock guide names PR & Media Engagement; its branded Ahmedabad IMG-05 recommendation remains excluded without clearance. The company letter confirms concept/design/production/on-ground execution, not detailed journalist networks or PR packages.

Two new high-resolution photographs downloaded and inspected: [Luis Quintero, Pexels 8456858](https://www.pexels.com/photo/operator-filming-interview-on-camera-outdoors-8456858/) and [Maksim Romashkin, Pexels 13812424](https://www.pexels.com/photo/cameraman-operating-a-professional-camera-13812424/), each listed Free under the [Pexels licence](https://www.pexels.com/license/). Originals retained; eight WebPs generated at 480/768/1280/1920 widths and registered in existing assets.ts/media types. Incidental equipment/apparel marks remain subject to publication review.

Reused VID-15 ([Werner Pfennig 6952253](https://www.pexels.com/video/woman-talking-to-the-press-6952253/)), PHOTO-PRESS, PHOTO-PODIUM, PHOTO-SEMINAR and appropriate supporting/related photography. Probe verifies the existing 1280×720 H.264 clip has no audio and a fast-start moov atom before mdat. Matching optimized poster retained. Actual frame-five image and browser recordings were inspected. **New videos downloaded: zero. Client project media extracted: zero.** Additional [interview-production candidate 40923830](https://www.pexels.com/video/professional-studio-interview-behind-the-scenes-40923830/) was listed Free but its source download request returned HTTP 403; it was not integrated or falsely recorded as acquired.

All new headings, narrative, category descriptions, capabilities, process, captions and CTA are original proposed copy. Four documented broad disciplines are used rather than inventing six press-specific packages. General [PRSA terminology](https://www.prsa.org/about/all-about-pr/glossary-of-terms) informs context only. No media partnerships, journalist relationships, guaranteed coverage/placements, distribution network, crisis expertise, client projects or performance statistics are claimed. Stock is explicitly illustrative, never presented as our event, team, facilities or equipment.

## Actual verification

- All five required checks passed: format, typecheck, lint, format:check and production build; logs/checks.json retained.
- Fifteen exact viewports, ${summary.sectionSamples} section-entry samples, actual Hero/section screenshots and nine visual comparison sheets. ${summary.overflow.length} horizontal-overflow samples, ${summary.broken.length} broken-loaded-image samples, maximum ${summary.maxPlaying} concurrently playing video. Mobile labels flow beneath the heading without clipping; no global type reduction.
- Chrome and Edge: ten complete eleven-route cycles each, **220 transitions total**. No sampled duplicate trigger IDs, detached triggers, orphaned observer targets, stale locks, preloader replay or broken loaded images; one Lenis root and one Footer on main/service routes. Settled observer follow-up also returned zero detached targets. Browser exceptions/HTTP failures are separately recorded as observed rather than inferred from route existence.
- Targeted existing interactions: all eight CTAs selected SRV-01 through SRV-08 correctly; all six exhibition stages and all five activation/MICE journey stages selected/read out correctly. Sports, Digital and PR gallery samples had one active video and zero during the contact overlay.
- PR category keyboard Space toggle, SRV-08 preselection, Escape, focus restoration, draft Keep current/Switch service and name retention are recorded. Video paused offscreen, on actual document.hidden, ContactModal, mobile navigation and reduced motion. Returning visible/closing navigation resumed eligible playback. AX snapshot found no unnamed image/button nodes; this is not full accessibility conformance.
- Native Chrome and Edge zoom at baseline 100%, 125%, 150%, 200% used browser settings with emulation override cleared. Actual DPR rose to 1.25/1.5/2 and CSS viewport shrank; no measured overflow. Screenshots/JSON identify the engine.
- Desktop/mobile actual reload motion videos show all six brand stages, exact The Hype Co. text, dock geometry and lock release; internal navigation does not replay. Process samples captured actual 0/25/50/75/100% and reverse progress. Existing shared animation registration/cleanup remains; no extra engine/dependency.
- Production artifact scan found ${summary.distPrivate.length} private-document/source-archive/credential-path matches. Existing robots and noindex,nofollow remain; no invented domain/canonical.

## Local production performance

Cold cache-disabled production-preview observations, five desktop and five mobile-viewport runs; no CPU/network throttling. Includes actual reload preloader and actual LCP-element attribution. Transfer snapshots can vary while video responses finish. These are local synthetic measurements, not Lighthouse or real-user scores.

| Environment | Runs | LCP ms | FCP ms | CLS | Transferred bytes | Initial requests |
| --- | --- | --- | --- | --- | --- | --- |
${perf}

Route-only chunks: ${summary.routeChunks.map(r=>r.path.split('/').pop()+' ('+r.bytes+' bytes)').join(', ')}. Phase 25 reported 9,532-byte JS and 1,420-byte dedicated CSS. PR adds gallery/copy data; JS is about 0.8 kB larger while dedicated CSS is smaller. Local desktop LCP includes a 640 ms outlier, still below one second; timings are not a controlled causal comparison between phases. Initial transfer is materially lower than Phase 25’s roughly 3.6 MB desktop observation because the reused PR clip is smaller. No uncontrolled simultaneous playback was observed.

## Eight-service readiness and carry-forward

All eight dedicated implementations are available. SRV-01–06 retain prior implementation evidence and pending detailed client/publication review. **SRV-07 / Phase 25 remains Partially Completed** with P25-01–07 preserved. SRV-08 technical implementation is delivered, with PR scope/copy/publication approval, the additional-footage gap and unavailable-environment tests recorded. No service is newly declared finally client-approved or public-release-ready.

The [consolidated matrix](16-all-eight-services-readiness-matrix.md) records actual canonical routes, Hero/supporting media, unique content, namespaces, enquiry IDs, related links, approval status and outstanding media/verification for every service. The [project issue register](../PROJECT-ISSUE-REGISTER.md) carries Phase 25 and shared issues into future authorized review. It is input for Phase 30, not authorization to begin it.

## Remaining limits

Client approval of detailed PR scope, proposed copy and stock publication remains required. Additional unique interview footage could not be downloaded from the researched candidate. Physical devices, Safari, Firefox, live screen readers and a complete contrast/motion/accessibility audit were unavailable/not exhaustively performed. Synthetic browser samples do not prove absence of every memory leak or media failure. Phase 25’s missing historical pristine-before and new licence screenshot/PDF proof are not retroactively closed. Work/contact fallbacks retain their existing placeholder behavior. Temporary verification servers/browsers are stopped at close-out. No later phase begins automatically.

## Requirement status

| Brief § | Requirement | Status | Evidence / qualification |
| --- | --- | --- | --- |
${headings.map(h=>`| ${h.number} | ${h.title} | ${h.number===22?'Not Applicable':partial.has(h.number)?'Partially Completed':'Completed'} | ${h.number===22?'Optional generated asset unnecessary; real photography retained.':partial.get(h.number)??'Implemented or checked; see corresponding topic document and raw verification evidence.'} |`).join('\n')}
`;
fs.writeFileSync(root+'15-phase-26-completion-report.md',text);
