# Phase 17A completion report · THE HYPE CO.

**Research delivered · implementation paused · 14 December 2026.** The next eligible task is Phase 17B, About Page Hero Section, after explicit approval.

## A · Reference

[Two26 About](https://two26.studio/about) has **eight editorial beats including Footer**. Four main section elements group the first seven. The fixed header, menu, preloader, profile detail and contact overlay are independent states. Oversized orange typography, two black tags, a winding stroke, alternating drawings, saturated orange and warm cream, square photo tracks and generous spacing form the visual sequence.

|Viewport|1920×1080|1440×900|1280×800|1024×768|768×1024|767×844|430×932|390×844|375×812|320×568|568×320|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Measured scroll height|10937|8622|7695|6577|7357|8839|7850|7118|6847|5448|5910|

Use the inner wrapper for measurements. At 1440×900 the travel distance is 7722px. At 390×844 it is 6274px. Full measurement and method tables appear in reports 01–04.

## B–D · Observations, motion and content decision

Dimensions below pair 1440 and 390 samples. The two story boxes sit inside a larger 2312/736px narrative span. Copy is proposed, subject to review.

|Order and reference treatment|Proposed heading and editorial direction|
|---|---|
|1 Hero, 814/485px high. Cream, masked orange title 160/64px, tilted tags and illustrated introduction|**Before the doors open** · Introduce event management, exhibitions and activations across Maharashtra with the Mumbai Metropolitan Region as the focus. Use a new door outline|
|2 Origin, 592/184px inner panel. Left drawing, right 48/17px heading and lines on a growing stroke|**Who’s coming through the door?** · Contrast what a delegate and a visitor need. Draw a pass|
|3 Studio scope, 552/184px inner panel. Same type with art and prose mirrored|**From drawing to show floor** · Connect stage design to what people can see, hear and move through|
|4 Team, 992/1808px orange band, cream 100/48px heading, three portraits across then stacked, click or tap opens detail|**Three ways to read a room** · Ask a question for companies, brands and individuals. Use type cards. No verified portraits or biographies|
|5 Moodboard, 1178/674px, dark centred 100/48px title, two opposing 400/192px square tracks|**The room in motion** · Disclose illustrative stock. Consider VID-07/14/11/13 posters and IMG-01/03, subject to review|
|6 Rules, 1740/1712px, orange 80/48px display and dark explanations on sticky cream rows|**Questions before showtime** · Sightlines, arrival routes, setup order and cue handover. Stack copy vertically on mobile|
|7 Capabilities, 686/860px, black 100/48px title above 25 wrapping outlined labels with hover fills|**Where it comes together** · Draw eight approved category names from the registry and invite an enquiry|
|8 Footer, 900/844px, orange field, rising 60/40px heading, links and large mark|Reuse the existing Footer and contact action. Preserve the Hype Co. mark, responsive groups and actual contact details|

The story background and stroke reverse with scroll. Masked reveals have separate timing. The rules use CSS sticky cards with scrubbed progress, with no observed ScrollTrigger pins. Phone retains movement and starts partway along the path. The title wraps across three lines at 768 and five at 767. A direct entrance shows the drawn loader and curved sweep. Navigation created new documents on the reference. About contact kept the document. Precise unmeasured timing and route-replay limits are listed in reports 05–06.

The company letter supports region, audience, scope and priorities. The visual guide supplies service categories. Neither establishes a founder story or real projects. Read 07–09 for full copy, exact file paths, alternatives, evidence and exclusions, including IMG-02/04/05 and VID-06/10.

## E · Engineering decision

After approval, register the lazy about child inside the existing shell. Keep one main, one session loader, one Header, one provider-managed Lenis and one shared dialog. HomePage owns its Footer. About should import that component once. Scope GSAP per section and revert on exit. Keep gallery images lazy and pause motion on hidden tabs, overlays or user request. Preserve existing licensed fonts, focus, contrast, one H1, reduced-motion alternatives and zoom reflow. No new library needed.

Retain noindex, nofollow. Proposed title **About Us | The Hype Co.** Confirm direct-load and client-side metadata before release. No domain, canonical or sitemap addition now. Treat Phase 16 performance as a regression benchmark only. See 10–12.

## F · Development gates

17B hero only → 17C paired narrative and path → 17D audience cards → 17E atmosphere gallery → 17F showtime questions → 17G capability labels and CTA → 17H integration and Footer → 17I QA and technical SEO. Approval for 17B remains outstanding. See 13–14.

## G · Evidence and requirement register

[Desktop](references/desktop/) · [Tablet](references/tablet/) · [Mobile](references/mobile/) · [146 section frames](references/sections/) · [33 interaction views](references/interactions/) · [Motion](references/animations/) · [Measurements](references/measurements/)

486 JPEGs, 25 MP4s and 41 JSON records. JPEG metadata and MP4 durations checked. Full-height views are scroll composites with repeated fixed UI. Use the settled JSON for geometry and original frames for transitions. No visual estimate is substituted for measured pixel values. Recordings are sampled, with physical-device and exact easing limits.

|Brief item|Status|Outcome|
|---|---|---|
|01 Objective|Completed|Research and planning only|
|02 Workspace|Completed|Existing repository used|
|03 Homepage|Completed|No production edits|
|04 Prior materials|Completed|Phase 01 archive 23–29, client and reference notes, manifests, design system, shell, contact, integration and Phase 16 handover reviewed|
|05 Live reference|Completed|About and relevant navigation inspected|
|06 Inventory|Completed|Eight visual beats and separate overlays|
|07 Desktop|Completed|Three sizes, entry, settled, stitched full views, sections, interactions and geometry|
|08 Responsive|Completed|Eight additional emulated sizes including landscape|
|09 Motion audit|Partially Completed|Observed states, runtime offsets and available timings recorded. Some exact curves, hover and footer details unknown|
|10 Recordings|Completed|Both directions desktop and mobile, focused sequences and pointer/touch samples|
|11 App audit|Completed|Router, providers, hooks, media, config and shell mapped|
|12 Stack|Completed|Installed and locked versions compared|
|13 Reuse|Completed|Page-local Footer decision and shared dialog verified|
|14 Navigation|Partially Completed|All requested transitions exercised. History restoration and universal loader replay unresolved|
|15 Client files|Completed|Both actual Word documents read|
|16 Content restrictions|Completed|No unsupported achievements, staff or guarantees|
|17 Content architecture|Completed|Draft and source per beat|
|18 Duplication|Completed|Audience and production angle replaces repeated Home sections|
|19 Inventory|Completed|All 53 production manifest paths and 19 original media and item-proof pairs located|
|20 Mapping|Completed|Media choices and fallback table in 09|
|21 Publishing review|Completed|Five flagged visuals excluded, sign-off pending|
|22 Team alternative|Completed|Editorial audience cards proposed|
|Authentic profile reproduction|Blocked|No client portraits, bios or permissions|
|23 Design system|Completed|Preserve fonts, logo, palette and contrast|
|24 Components|Completed|Six planned owners plus shared Footer|
|25 Metadata|Completed|Gated route plan only|
|26 Performance|Completed|Home comparison and loading plan|
|27 Accessibility|Completed|Section-specific acceptance checks|
|28 Matrix|Completed|Eight rows in 11|
|29 Roadmap|Completed|17B–17I defined|
|30 Preservation|Completed|Git status and tracked-file diff reviewed|
|31 Fidelity|Completed|Six categories in 14|
|32 Documentation|Completed|Fifteen reports and seven evidence folders|
|33 Restrictions|Completed|No implementation, dependency installation or publication|
|34 Handover|Completed|This report and linked evidence|
|Production About benchmarks and launch|Not Applicable|Outside the research phase|

## Preservation record

Initial Git status was clean at 8dc47a4f68c742067361f9019ae7f38e701c83f0. Only docs/phase-17 appeared in the final working-tree check. No tracked changes to src, public, source-assets, package files, Vite config or index. The wildcard still serves /about, the contact dialog remains in RootLayout, and existing dist output retains noindex, nofollow and Disallow: /. No build, dependency installation, deployment, new domain, activated route or Phase 17B work occurred. This is a preservation check, with no new production runtime QA claim.

## Detailed reports

- [01 about reference page overview](01-about-reference-page-overview.md)
- [02 reference section inventory](02-reference-section-inventory.md)
- [03 desktop layout analysis](03-desktop-layout-analysis.md)
- [04 tablet and mobile analysis](04-tablet-and-mobile-analysis.md)
- [05 about animation and motion audit](05-about-animation-and-motion-audit.md)
- [06 navigation and page transition analysis](06-navigation-and-page-transition-analysis.md)
- [07 client company content analysis](07-client-company-content-analysis.md)
- [08 about content and copy mapping](08-about-content-and-copy-mapping.md)
- [09 about media asset mapping](09-about-media-asset-mapping.md)
- [10 component and route architecture](10-component-and-route-architecture.md)
- [11 reference to hype co adaptation matrix](11-reference-to-hype-co-adaptation-matrix.md)
- [12 seo accessibility and performance plan](12-seo-accessibility-and-performance-plan.md)
- [13 section wise development roadmap](13-section-wise-development-roadmap.md)
- [14 client inputs and reference limitations](14-client-inputs-and-reference-limitations.md)
