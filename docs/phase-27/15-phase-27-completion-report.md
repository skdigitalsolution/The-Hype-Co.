# Phase 27 completion report

**Technical Work / experience gallery implementation complete. Overall Phase 27 status: Partially Completed. Verified client portfolio: Blocked — Client Content Required.**

Final route: `/work`, implemented as one lazy route replacing the existing fallback. No separate Portfolio/Gallery navigation, fictional case-study routes, ContactModal expansion, backend work, public deployment/indexing or Phase 28 development.

## Reference and page sequence

Reviewed the actual [Two26 Work page](https://two26.studio/work), archived desktop Work hero/listing/hover images and mobile entrance, existing Hype Showcase and the Global Design Lock. Preserved the four-item Header, transparent H lockup and exact The Hype Co. name, Barlow Condensed/DM Sans, palette, typography proportions, editorial whitespace, rounded media, mask/perspective/hover language, Lenis, existing contact system and orange Footer. Original code/media were used; reference code/projects/illustration were not copied. Before captures show the genuine pre-edit Work fallback.

1. THIS IS WHAT / HYPE LOOKS LIKE. — offset editorial heading, anchored black labels, real pre-show preparation photograph and visible authenticity disclosure.
2. EXPERIENCES / IN FOCUS. — category pills, media-format pills and live result count.
3. Unified large-media editorial listing — photographic, cinematic and behind-the-scenes entries; no duplicated photo/video sections.
4. LET’S CREATE / THE NEXT BIG THING. — existing magnetic global enquiry action and reversible DrawSVG accent.
5. One shared Footer.

## Project verification and media

Both original DOCX packages were reopened and their media/relationship contents inspected. Neither supplies embedded photos/videos, genuine project records, approved client names, scope records, dates/locations or publication permission. The approved featuredProjects collection remains empty and its source hash is unchanged. **No genuine project assets were extracted and no completed project was fabricated.**

The gallery uses **16 photographs and five unique films**, plus one distinct preparation Hero photograph: **17 photos / five films across the page**. Five preparation subjects are represented across Hero/gallery. All are previously optimized licensed illustrative stock; **new photograph downloads: zero; new video downloads: zero; generated renders: zero.** Existing media was sufficient, so no filler assets or duplicate downloads were introduced.

Photo subjects include conference gathering, actual exhibition hall, wedding mandap/table/florals/preparation, immersive audience participation, concert arena, stadium crowd, meeting room, multimedia editing, interview production, microphone, stage rigging, sound desk and camera preparation. Films: VID-16 corporate meeting; VID-12 wedding stage; VID-19 electronic festival; VID-07 LED stage; VID-15 press interaction. All five probe as H.264, no audio, fast-start, with existing matching WebP posters. The gallery's stock classifications/captions do not establish company VR services, owned equipment, staff, venue partnerships or completed events.

Consolidated inventory covers the current 27 upgraded photographs, 19 video entries, canonical images/renders, prior manifests and actual selected records. Existing assets.ts and src/types/media.ts remain authoritative; Work data references asset IDs rather than creating a parallel URL registry. Original source files and licensing proofs were preserved.

A historical manifest inconsistency was resolved for this phase by exact runtime path: the Phase 24 festival record says VID-16, while the current registry correctly uses VID-19; VID-16 is the separate corporate-meeting clip. The [individual Mixkit 4188 page](https://mixkit.co/free-stock-video/stage-of-an-electronic-music-festival-4188/) explicitly allows commercial/personal use under Stock Video Free License. Historical records were not rewritten. Some older creators/download dates remain missing; direct provider asset URLs, actual originals and prior licence ledger evidence are retained, and null fields are not fabricated. The Hero original's embedded IPTC by-line records martindearriba.

## Filters, previews and contact

Eleven populated categories include every required primary category plus Sports, MICE, Digital, PR and Behind the Scenes. All media/Photographs/Films controls filter the same gallery and expose a resettable empty state for unmatched combinations. Native buttons support focus, arrow/Home/End focus movement, Enter/Space activation and touch. Rapid switching applies the latest request and cleans up old card triggers.

Photo preview is a centered native dialog using the existing owner-keyed lock architecture, not a new modal/player library. It supports responsive full-size images, original aspect ratios, previous/next, position/captions/alt text, arrow keys, Tab containment, Escape, Close, internal short-screen scrolling, resize-open, focus restoration and route cleanup. Category/service enquiry closes preview, preserves its connected opener and hands off to the existing ContactModal with the canonical service ID. Generic Work enquiry preserves an existing service choice/name draft.

Gallery films are poster-only until selected: no initial video element or MP4 request. One intentional player uses native controls/fullscreen where supported. Navigating media removes the previous player. Hidden document pauses it and returning does not override a pause; contact/mobile overlay and filter/route removal stop/dismiss it. Reduced motion opens a paused poster with explicit playback available. No audible autoplay or unauthorized soundtrack.

The Homepage retains its Showcase and honest atmosphere caption, with one View Experiences pill linking to Work. About/Services shared navigation already links to Work; no unnecessary body CTAs or redesign were added. Desktop/mobile Work active state, direct entry/reload, Back/Forward and relevant service links are verified. No per-stock case-study placeholder was created; optional verified fields remain absent until genuine content/permission exists.

## Verification and resolved issues

- All five required checks passed: format, typecheck, lint, format:check, production build. Raw checks/logs retained.
- Chrome and Edge each captured all **15 requested viewports**, including Hero, filters, gallery, enquiry, Footer and photo preview: **180 viewport screenshots** plus detail/motion evidence. No measured page/dialog overflow or broken loaded images. Six visual comparison sheets and selected full-size images were inspected.
- Corrected final interaction runs have **zero assertion failures and zero recorded browser exceptions/HTTP errors**. They cover 33 category/format combinations, rapid/repeated All, visible opacity, reset state, native keyboard/touch, photo next/previous, focus trap/restore, resize-open, five films, single-player state, document-hidden pause, contact handoff, route-close/history and reduced motion. AX snapshot found zero unnamed button/image nodes; this is not a full WCAG certification.
- Initial keyboard evidence contains a harness false-negative caused by omitting Enter's character event. Initial JSON is preserved; corrected native input plus separate Enter/Space tests pass. A real repeated-active-filter dim-state issue was also found and fixed: unchanged filter requests restore opacity/position instead of waiting for an incoming context that does not rerun. Final tests assert grid opacity 1.
- **Ten twelve-route cycles per browser: 240 core-route transitions.** Recorded zero duplicate trigger IDs, nested SplitText masks, detached triggers/observer targets, stale locks, unwanted preloader replay or broken loaded images; one Lenis root and one Footer on all twelve implemented core pages. Existing all-eight enquiry selections, six exhibition stages, five activation/MICE stages and Sports/Digital/PR gallery overlay samples also passed in the targeted run.
- Pending-filter route removal and mobile-overlay ownership were separately exercised. Header, Footer, Preloader, ContactModal, InteractionProvider, Digital/PR content and approved-project data retain their exact pre-edit hashes. Work routing, SEO, navigation metadata and the intended Home link changed.
- Native Chrome/Edge zoom baseline 100%, then 125/150/200% changed actual DPR to 1.25/1.5/2 with a correspondingly smaller CSS viewport and no measured overflow. This uses installed headless browsers, not a CSS scale substitute. Physical hardware/Safari/Firefox/live screen readers were unavailable.
- Actual desktop/mobile motion videos include all six reload brand stages and page handoff, 0/25/50/75/100% scroll and reverse, filter transitions, hover, photo open/next/close and video. Scoped work-page masks, perspective and DrawSVG remain; no new engine, duplicate preloader/Lenis or global killAll.
- Production private-source scan: 0 DOCX/source-archive/credentials-path matches. Work SEO is Work & Experiences | The Hype Co., with an explicitly illustrative description. noindex,nofollow, robots and conditional approved-origin canonical protection remain. No domain invented.

## Controlled local performance

Five desktop and five mobile-viewport uncached production-preview observations; no CPU/network throttling and no Lighthouse/RUM claim. The final dataset identifies the actual LCP image by URL/alt, records long tasks and route resources, and includes the document reload preloader.

| Environment | Runs | LCP ms | FCP ms | CLS | Transferred bytes | Requests | Image requests | MP4 requests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Desktop | 5 | 192–392 | 92–192 | 0–0.004208133131322874 | 679181–679181 | 23–23 | 9–9 | 0–0 |
| Mobile viewport | 5 | 172–204 | 88–104 | 0–0 | 632571–632571 | 23–23 | 9–9 | 0–0 |

Route-only files: WorkPage-C0HhvhE7.js (17143 bytes), WorkPage-Dva0zJ72.css (6695 bytes). No video plays or downloads initially; initial image requests are fewer than the complete selected collection. During intentional preview tests only one video plays. Initial transfer is lower than Phase 26's video-led PR page; Work's additional route JS/CSS reflects filters/dialog/gallery content. These are local synthetic observations, not a controlled production-vs-production comparison.

## Client-content and remaining limits

**Blocked:** verified portfolio projects, case-study content and publication permission. Client must supply actual project scope, approved attribution, genuine media and any date/location details before activation. Current illustrative stock and proposed marketing copy also await publication review. Historical missing attribution/download metadata remains explicit. Complete manual contrast/assistive-technology review and physical/Safari/Firefox tests remain unavailable/not exhaustive; browser-native fullscreen was not certified on physical hardware.

Phase 25 remains Partially Completed, with all prior scope/media/verification limitations preserved. Phase 26 and earlier client/publication dependencies are not retroactively closed. See [the project issue register](../PROJECT-ISSUE-REGISTER.md), [Phase 25](../phase-25/15-phase-25-completion-report.md) and [the eight-service matrix](../phase-26/16-all-eight-services-readiness-matrix.md). Temporary verification servers/browsers are stopped at close-out. **Stop before Phase 28.**

## Requirement-by-requirement status

| Brief § | Requirement | Status | Evidence / qualification |
| --- | --- | --- | --- |
| 1 | Primary Objective | Partially Completed | Illustrative Work implementation delivered; verified client portfolio is client-content blocked. |
| 2 | Project Workspace | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 3 | Previous Development Status | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 4 | Mandatory Documentation Review | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 5 | Permanent Global Design Lock | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 6 | Final Navigation Architecture | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 7 | Work Page Reference Analysis | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 8 | Work Page Reference Adaptation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 9 | Original Client Word Documents | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 10 | Existing Media Inventory | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 11 | Media Selection Priority | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 12 | Online Media Research | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 13 | Genuine Project Verification | Blocked | Client Content Required: no verified project records/media/publication permissions. |
| 14 | Portfolio Authenticity Rules | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 15 | Route and Architecture | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 16 | Typed Portfolio Data Model | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 17 | Hero Content | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 18 | Hero Design | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 19 | Hero Animation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 20 | Category Structure | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 21 | Category Filter Design | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 22 | Filter Animation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 23 | Main Gallery Layout | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 24 | Gallery Media Mapping | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 25 | Media Quantity Targets | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 26 | Media Card Content | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 27 | Photography Presentation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 28 | Image Lightbox | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 29 | Video Gallery | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 30 | Video Presentation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 31 | Single-Active-Video Coordination | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 32 | Behind-the-Scenes Content | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 33 | Behind-the-Scenes Design | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 34 | Work Enquiry | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 35 | Footer | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 36 | Header Navigation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 37 | Homepage Integration | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 38 | About and Services Integration | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 39 | Future Project Detail Readiness | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 40 | Image Optimization | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 41 | Video Optimization | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 42 | Asset Manifest | Partially Completed | Known source/licence/original/runtime paths recorded; some historical creator/download-date metadata remains missing and is explicitly null. |
| 43 | Motion Architecture | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 44 | Text Overflow Prevention | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 45 | Scroll Text Animation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 46 | Brand Transformation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 47 | Responsive Viewport Matrix | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 48 | Filter and Gallery Interaction Testing | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 49 | Native Browser Zoom and Cross-Browser Testing | Partially Completed | Chrome/Edge headless native zoom passed; Safari/Firefox/physical mobile and live assistive-technology environments unavailable. |
| 50 | Animation Verification | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 51 | Accessibility | Partially Completed | Automated semantics/keyboard/focus/touch/reduced-motion checks passed; complete manual contrast/accessibility audit not certified. |
| 52 | Performance Verification | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 53 | Existing Website Regression Testing | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 54 | Lifecycle Verification | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 55 | SEO | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 56 | Code Quality | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 57 | Required Documentation | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 58 | Final Acceptance Criteria | Partially Completed | Technical gallery acceptance passed; genuine portfolio remains blocked and client publication/copy approvals remain pending. |
| 59 | Strict Restrictions | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
| 60 | Final Completion Report | Completed | Implemented or reviewed; see matching topic document and raw evidence. No final client/publication approval implied. |
