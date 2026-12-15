> **Subsequent design-lock amendment:** The background-video hero treatment described below has been superseded. The original editorial hero and separate cinematic video frame are restored. See [the amendment](16-global-design-lock-amendment.md) and [current design policy](../GLOBAL-DESIGN-LOCK.md). Measurements below describe the earlier build.

# Phase 21.2 completion report

Implementation and local verification are complete for the authorized Home/About refinement. Client-content-blocked items remain open. No public deployment, indexing activation, extra main navigation page, Work implementation, ContactModal expansion or Phase 22 development occurred.

## A. Requirement coverage

| Original requirement | Before | After / disposition |
| --- | --- | --- |
| Home background video | Partially Implemented: separate video frame | Implemented: integrated video behind original headline |
| Home About introduction | Already Present | Already Present: manifesto, reveal, pills and pin preserved; About link added |
| Home services overview | Already Present | Already Present: eight-node path preserved; directory link added |
| Home featured projects | Client Content Required | Client Content Required: typed model and integration contract ready, no fictional cards |
| Home Why choose us | Partially Implemented: execution principles | Implemented: explicit Why choose us label, same five-card interaction |
| Home client testimonials | Client Content Required | Client Content Required: typed model ready, none rendered |
| Home contact CTA | Already Present | Already Present: shared Footer/global modal |
| Home supporting FAQ | Already Present | Already Present: eight questions unchanged |
| About introduction | Already Present | Already Present: verified business/region and eight capabilities |
| About Our story | Partially Implemented: audience narrative | Implemented: purpose narrative using verified activities; chronological history Client Content Required |
| About mission and vision | Missing | Partially Implemented: dedicated proposed statements, approval visibly pending |
| About Our approach | Partially Implemented: philosophy/questions | Implemented: explicit approach label, philosophy/questions preserved |
| About Our process | Partially Implemented: implied workflow | Implemented: five ordered stages, responsive photos and DrawSVG |
| About behind-the-scenes | Partially Implemented: production stock photo | Partially Implemented: production photo emphasized; genuine company BTS Client Content Required |
| All eight service categories | Already Present | Already Present in overview and registry |
| Eight service detail pages | Partially Implemented: SRV-01–03 | Scheduled for Future Phase: SRV-04–08 unchanged |
| Work corporate events, exhibitions, weddings, brand activations, concerts | Scheduled for Future Phase | Phase 27; genuine portfolio Client Content Required |
| Work event photographs, videos, BTS gallery | Scheduled for Future Phase | Phase 27; authentic rights-cleared media required |
| Let's Talk contact form, phone and email | Already Present | Already Present; draft protection preserved |
| Verified office location and Google Maps | Client Content Required | Phase 28; no invented street address or regional map |
| Quote event type/date/venue/audience/budget/contact details | Partially Implemented | Scheduled for Future Phase 28 expansion in existing modal |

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

| Build | Page | CSS width | Median LCP | Median FCP | Median CLS | Requests | Resource bytes | Playing videos |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| before | / | 1440 | 404 ms | 404 ms | 0.00008511 | 15 | 2,814,157 | 1 |
| before | / | 390 | 424 ms | 424 ms | 0.00000000 | 17 | 2,862,813 | 1 |
| before | /about | 1440 | 392 ms | 116 ms | 0.00001039 | 18 | 526,952 | 0 |
| before | /about | 390 | 352 ms | 108 ms | 0.00000000 | 18 | 466,712 | 0 |
| after | / | 1440 | 324 ms | 324 ms | 0.00008466 | 15 | 2,814,624 | 1 |
| after | / | 390 | 272 ms | 272 ms | 0.00000000 | 17 | 2,863,280 | 1 |
| after | /about | 1440 | 348 ms | 104 ms | 0.00001039 | 18 | 528,847 | 0 |
| after | /about | 390 | 328 ms | 96 ms | 0.00000000 | 18 | 468,607 | 0 |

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
