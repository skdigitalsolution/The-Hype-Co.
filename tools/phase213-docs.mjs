import fs from 'node:fs';const root='docs/phase-21-animation-fixes/';const write=(p,t)=>fs.writeFileSync(root+p+'.md',t.trim()+'\n');
write('01-global-visual-bug-audit',`# Global visual bug audit

Six implemented routes audited from the existing registry: /, /about, /services, /services/events-live-experiences, /services/exhibitions-trade-shows-conferences and /services/experiential-marketing-brand-activations. Work and the other five service details remain unimplemented; no new route was created. The supplied attachment contains bug descriptions but no separate screenshot files. Actual local before captures were collected instead.

| ID | Verified issue / scope | Root cause | Resolution |
| --- | --- | --- | --- |
| B01 | Home hero stickers detached from type | Bottom-aligned service list and percentage transforms independent of headline fragments | Stable phrase anchors, outer positioned labels, existing inner motion |
| B02 | Home manifesto stickers far from text | 92%/93%/88% edge offsets on a large editorial container | Measured execution/Creating/impact word anchors |
| B03 | About Planning/Production drift into media/body | Percentages referenced the complete hero including its lower media row | Heading-only positioning wrapper, nonempty text anchors and line edges |
| B04 | Normal-motion manifesto reveal missing on short/non-fitting screens | Fit check reverted the entire GSAP context and returned without a reveal | Fit-aware pin or natural-flow scrub; same reversible colors and pill timing |
| B05 | Hero heading lacks requested reveal mask | Existing word entrance used opacity and small displacement without word masks | Supported SplitText word masks and masked displacement; still entrance-only |
| B06 | Showcase service captions clipped | truncate utilities force ellipsis at 320/768/992/1024px samples | Natural wrapping inside the existing caption composition |
| B07 | Enlarged-text overflow across pages | Single-line pills, implicit grid minimums, long heading words, Footer's minimum track | Targeted wrapping/min-width:0/minmax(0,1fr) fixes; no global font reduction |
| B08 | Hero stock disclosure hidden by video | Absolutely positioned video paints after the caption with no caption stacking level | Local z-index:1 on the disclosure |

Eight pre-existing/requested correction groups above; one additional temporary observer bug was found during implementation and corrected: observing SplitText's replaceable anchors retained detached nodes after resizing. Final hook observes stable containers/label wrappers only. Final observer/trigger tests distinguish this corrected intermediate attempt from the initial website.

Normal-size manifesto header overlap was not reproduced in the settled baseline at 1440 or 390; measured header height and fit are now used explicitly. An early harness sample caught the preloader before its lock effect; it was rejected and captures were repeated after overlay removal. Baseline reveal does work at normal desktop/phone sizes; it was not universally absent. Short-screen suppression was reproducible at 568×320.

Evidence: verification/before/audit.json includes route, viewport, scroll position, selectors/classes, bounding rectangles, fonts, actual triggers and color samples. Before/after hero/manifesto PNGs and paired boards are retained. The full baseline matrix is verification/regressions/before-matrix.json.
`);
write('02-typography-and-overflow-root-causes',`# Typography and overflow root causes

Reviewed tokens.css, typography.css, layout.css, reset.css, font declarations, component headings, SplitText masks and responsive rules. Barlow Condensed and DM Sans report loaded in runtime font checks. Existing global type scale, colors, weights and media containers are unchanged. Neither font replacement nor a global heading-size reduction was necessary.

Showcase truncate utilities really clipped captions even though page scrollWidth passed. The PR service node's 3–5px internal scrollWidth excess is a narrow lockup/glyph-bearing effect within the intended section, not a page-level overflow. It remains visible; meaningful content was not clipped to conceal it. Marquee tracks and the Services horizontal navigator intentionally extend beyond their clipped/scrollable viewports.

At 320px with 32px root text, real failures included: Home pill rows wider than the composition, implicit manifesto grid minimum driven by a long pill, Showcase/Services title minima, narrow process-copy grid children, nowrap Services/detail stickers, long detail section words and the Footer contact grid's implicit minimum track. Corrected their specific constraints and allowed natural wrapping. Footer navigation/contact retain the same visual arrangement at ordinary text sizes; no new layout template.

No new global overflow-x:hidden or clipping rule was added. Existing main/marquee/media containment remains. Fixed viewport widths, scrollbar width and global font tokens were investigated but not blamed without evidence. Final normal-motion matrix checks both document overflow and heading scrollWidth. Enlarged static checks separate settled geometry from intentionally transformed offscreen entrance cards.
`);
write('03-hero-floating-label-corrections',`# Home hero labels and entrance

The existing orange editorial headline, blush background, three black tilted pills and separate cinematic video frame remain. A ref on the existing copy composition and data anchors on its three phrase spans provide a stable coordinate system. Events follows create events, Exhibitions follows the first phrase, Experiences follows We create hype. Desktop label position is derived from those fragments rather than bottom offsets and translateY percentages. Below 992px the existing deliberate wrapping pill arrangement remains, now safe for enlarged text.

useFloatingLabels separates outer placement from the inner Pill's rotation, scale and label reveal. Layout offsets ignore animated transforms, measurements are batched after fonts/resize rather than every frame, and horizontal placement is bounded to the composition. SplitText can create empty deep-slice clones: only a nonempty measurable anchor is accepted. Container/label observers, resize/media/font listeners and pending frame are cleaned up.

The heading now uses installed SplitText's supported mask:words with its original entrance duration/ease and stagger. It is not a scroll animation. Existing preloader readiness, pill shell/text entrances and media fade remain. Reduced motion leaves the original readable headline and labels without split motion. The stock disclosure has a local stacking level above the video; video sources/playback architecture did not change.
`);
write('04-about-manifesto-positioning-and-pinning',`# Home manifesto positioning and pinning

The approved manifesto, typography, five-line desktop composition, annotation copy/rotations, scope of the section and About link remain. The original 11.75em desktop measure is retained. Creative Thinking anchors to execution, Seamless Planning to Creating, and On-Ground Execution to impact. On tablet/desktop, labels now bridge the appropriate typography edges; phone keeps the adjacent wrapping fallback. Label positions are independent of color/scale animation and outside text masks.

The stage uses a zero-minimum grid track so large text/pills cannot enlarge its column. Header clearance derives from the actual .hype-header rendered height plus 16px. When copy fits the remaining viewport and height is at least 420px, the original top-top pin and implementation scroll distance remain: 1.25 viewport heights desktop or .9 phone, clamped 420–1440px. These distances were earlier implementation estimates; the exact live reference distance is not asserted.

When pinning cannot fit, the same word/color/pill scrub runs in natural document flow from top 80% to bottom 35%. This preserves normal-motion animation on short/enlarged layouts rather than removing it. Reduced motion remains static, fully readable and unpinned. Resize rebuilding waits 150ms, checks a stable geometry key and reverts only the owned context. It observes stable section/header dimensions rather than refreshing in response to its own split/pin mutations. No empty pinned overflow region or new scroll engine.
`);
write('05-scroll-text-animation-restoration',`# Scroll text animation verification

The baseline Home manifesto trigger was present and reversible at ordinary desktop/phone dimensions; its short-screen absence was caused by the fit-return path. The corrected trigger home-about-reveal exists in both fitting and non-fitting normal-motion layouts. Its 17 words start muted peach, advance through orange into black, while three orange pills enter at the existing staggered progress points. Reverse scrolling restores earlier colors and pill states.

Services intro words and all three detail introduction scrubs were inspected in the actual production runtime. They already initialize and progress correctly; their distinctive animations were preserved rather than rewritten. About line reveals, narrative DrawSVG, sticky question progress, purpose/process panels and body heading reveals also retain their separate behaviors. Homepage hero now has word masks; body line masks and original image/path reveals remain.

verification/scroll-progress/results.json records start/end, actual scrollY, requested and actual trigger/timeline progress, isActive, target colors/opacity/transforms, reduced-motion state, pill opacity and Home header/copy rectangles. PNGs and desktop/phone MP4s cover 0/25/50/75/100%, then 50/0 reverse samples for each scrubbed text section. About's one-time line entrances are time-based after scroll entry, not falsely described as percent-scrubbed. Recordings show actual browser frames, with capture timestamps and encoder status.

Exact reference easing and pin distance were not supplied by the archived evidence. Existing measured/estimated implementation timings are preserved and clearly distinguished from qualitative reference progression.
`);
write('06-all-page-responsive-corrections',`# All-page responsive corrections

All six implemented routes were tested at all fifteen requested sizes, before and after: 1920×1080, 1440×900, 1280×800, 1024×768, 992×800, 991×800, 768×1024, 767×844, 480×844, 479×844, 430×932, 390×844, 375×812, 320×568, 568×320. Each page was sampled at five scroll positions as well as its actual hero capture. No page-level horizontal overflow was measured in the 90 final combinations. This is not treated as proof of label placement by itself; label/parent rectangles and targeted section/progress images supplement it.

Home: anchor placement, fit-aware manifesto, captions, pill wrapping and oversized-word containment. About: heading-bound stickers and process/purpose grid child minimums. Services: wrapping hero/scope pills and long section words; eight features/navigation/path unchanged. Shared service detail CSS: bounded wrapping stickers and canonical/section heading word wrapping; architectural assemblies/journeys/media and route-specific visual differences unchanged. Shared Footer: zero-minimum narrow grid/contact track and wrapping long text.

Enlarged root text at 320px uses 32px root size. Static/reduced-motion checks isolate layout and find no accidental visible heading/pill overflow on any route. Seven Services navigator pills are intentionally outside its horizontally scrollable window. A normal-motion initial check also reports offscreen perspective cards during their intended entrance; their settled geometry is verified separately. Nothing meaningful is hidden. Native zoom remains normal motion and is separately recorded.

Desktop/tablet/mobile folders contain actual before and after route/viewport screenshots. Final changes to geometry-query selection/observer bookkeeping were checked in targeted captures and lifecycle retests; they do not introduce a second responsive design system.
`);
write('07-gsap-and-lenis-lifecycle-verification',`# GSAP, SplitText, Lenis and observer lifecycle

Central GSAP registration and the single existing Lenis provider/controller remain unchanged. The existing controller drives Lenis from GSAP's ticker, forwards scroll to ScrollTrigger.update and removes its ticker/listener on destroy. No second engine, RAF loop or global killAll was introduced. The anchor hook schedules one frame only when geometry changes, never continuously during scrolling, and does not set React scroll state.

Ten same-document six-route cycles were run in Chromium and Microsoft Edge: 60 transitions per browser, persistent runtime token, actual shared ScrollTrigger census. Recorded fields include IDs, duplicates, detached trigger elements, active observer targets, orphaned targets, H1/Footer counts, split/nested word counts, locks/dialogs and ticker listener count. No duplicate IDs, detached trigger elements, nested Home word wrappers, orphaned targets or stale locks were found in the final cycle runs.

Resize/overlay checks cover the active Home pin, ContactModal open/close, 991px/390px/568×320/1440px resize, mobile menu/Escape and all-route reduced motion. Reduced motion leaves the Home words unsplit, three pills readable and no playing video. Tests instrument ResizeObserver/IntersectionObserver in the browser only; no diagnostics are shipped in production. An initial observer leak in the new hook was fixed and the final test repeated in both browsers.

SplitText cleanup uses revert, asynchronous work is guarded, and resize teardown cancels delayed work. The hook queries current anchors after a re-split, ignores empty deep-slice clones and never observes replaceable word spans. Supported installed APIs are used, including mask:words and onSplit. No heap-allocation or physical-device claim is made.

Evidence: verification/regressions/chrome-lifecycle.json, edge-lifecycle.json, chrome-interactions.json, edge-interactions.json and error logs. A few routes have fewer surviving once:true heading triggers after they have played; inventories are interpreted by lifecycle stage, not by assuming every trigger must remain forever.
`);
write('08-reference-design-preservation',`# Reference design preservation

The Global Design Lock and root AGENTS.md were read first. Reviewed archived Home hero/About screenshots, Phase 07 hero sequence, Phase 09 reference/pinning/pill reports, Phase 01 motion measurements and case-study hero reference imagery in Phase 19. Prior Phase 17A/18/19 and Phase 21/21.1/21.2 reports inform the retained architecture. A limited live text retrieval of the three requested case-study references was used as a continuity check, not as a new research phase or copied content.

References: https://two26.studio/ ; https://two26.studio/about ; https://two26.studio/work ; https://two26.studio/work/heygluco ; https://two26.studio/work/tanti-maria ; https://two26.studio/work/bagel-bar . Archived reference images show tilted labels crossing type edges and a pinned peach/orange/black color front; exact original timing remains partly inferred in earlier reports.

Unchanged: navbar source/layout, centered logo, magnetic Let's Talk CTA, four main navigation items, original headline, fonts/colors, separate video frame, realistic photographs/conceptual renders, media aspect ratios, functional SVG paths, shared providers, modal language and section sequence. Footer's narrow-text track sizing changes only to resolve overflow; the existing composition remains. No generic cards/template, new brand palette, background-video banner or pending service development.

Paired boards under verification/comparisons use genuine captures, before left and after right. Video content/frame timing can differ naturally. Archived measurements and current implementation measurements are not substituted for each other. No reference artwork, quotes or project credits were copied into the site.
`);
