# Responsive, motion and playback verification

Checked production build in local Chrome 159 and Edge 156 on 15 December 2026. [Summary](verification/summary.json) links the actual numeric results. Automation uses CDP and browser viewport emulation; physical devices, Safari, native browser zoom, screen-reader reading order and a full WCAG audit were not tested in this phase.

| Check | Chrome | Edge |
| --- | ---: | ---: |
| Service page / viewport combinations | 120 | 120 |
| Responsive/media/cleanup issues detected | 0 | 0 |
| Repeated internal route transitions | 40 | 40 |
| Lifecycle issues detected | 0 | 0 |
| Service contact preselection checks | 8 | 8 |
| Contact failures | 0 | 0 |
| Narrow-screen contact bounds checks / failures | 24 / 0 | 24 / 0 |
| Video placements checked | 16 | 16 |
| Playback issues detected | 0 | 0 |
| Forward/reverse scroll sequences | 16 | 16 |
| Scroll sequence failures | 0 | 0 |
| Runtime exceptions / HTTP errors | 0 / 0 | 0 / 0 |

Every service page was checked at 1920×1080, 1440×900, 1280×800, 1024×768, 992×800, 991×800, 768×1024, 767×844, 480×844, 479×844, 430×932, 390×844, 375×812, 320×568 and 568×320. Hero pill rectangles remained within viewport bounds. Desktop/mobile hero and gallery screenshots are in verification/after; the four existing page heroes were captured before changes in verification/before.

The matrix checks one H1/Footer, overflow at hero and scrolled positions, broken loaded images, video concurrency, duplicate ScrollTrigger IDs, disconnected triggers and observer targets. Five cycles through eight routes ran per browser without replaying the introduction. Full document entry on each route and an actual refresh replayed the brand animation.

Focused checks decoded and exercised all sixteen rendered video placements per browser, including manual pause/resume, ContactModal pause, offscreen pause, mute/inline playback and one active video. Reduced-motion checks mounted no videos. The probe waits for the modal's lock release before moving the viewport, so offscreen tests measure actual offscreen bounds.

Scroll tests sampled introductory prose and DrawSVG paths at approximately 15%, 85%, then 15% progress and recorded colors/dash arrays. Existing exhibition, activation and MICE stage controls remained operable. Existing pin declarations and rendered states are recorded where present; no new pinning was imposed on the four new pages. Scoped cleanup and matchMedia behavior remain in the shared system.

Accessibility-tree inspection found no unnamed exposed buttons/images; native labelled controls, intrinsic image dimensions and semantic sections remain. This is a targeted accessibility check, not certification. Home/About structural regression checks and eight /services feature/link checks also passed.

Local initial-navigation observations: FCP 96–3484ms; maximum recorded early CLS 0.0149. These are single local runs per route/browser, including the preloader, not throttled field-performance or comparative benchmark claims. Existing art-hero routes requested no video before scrolling; footage-hero routes requested their own hero clip, not every service video. Duplicate range requests are retained in the raw resource records. New MP4s are 679 KiB, 350 KiB, 675 KiB, H.264, fast-start and silent; see [probes](verification/video-probes.json).

Format, typecheck, lint, format check and production build all exited zero: [check results](verification/checks.json). The final content/alt-text corrections were checked again in the focused production run; they do not change the verified layout geometry.
