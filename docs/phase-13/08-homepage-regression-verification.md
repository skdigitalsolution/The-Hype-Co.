# Homepage regression verification

Chrome exercised the existing home components with the FAQ mounted. The worktree already contained Phase 11/12 changes. Phase 13 integrated through the homepage render and left those feature implementations intact.

| Area | Browser observations |
| --- | --- |
| Navigation | Desktop Work link drew its hover stroke and the magnetic CTA changed its transform under pointer movement. At 390 px the drawer locked document scrolling while the first FAQ remained open. Escape closed the drawer, restored trigger focus and preserved the 9,856 px scroll position. |
| Preloader | First entry displayed the overlay. A same-session reload skipped it. With document font readiness held open, the fallback completed and dismissed the overlay at about 5.33 s from navigation, including the exit sequence. Reduced motion dismissed the overlay and showed the poster. |
| Hero | Eight split headline words, three service pills and a loaded 1,280 px poster. The desktop 720p video played in view and was paused in the reported offscreen sample. Reduced motion rendered the poster and omitted video. |
| Curved marquee | The path offset moved, stopped on Pause, and remained available after resizing. Reduced motion removed the animated pause control. |
| About | Browser reported a pin and three annotation pills. Progress sampled 0 → 0.50 → 1 → 0.20 → 0 while scrolling through and back. Reduced motion removed the pin. |
| Showcase | The continuous track advanced, tiles showed different proximity scales, and the first card had a perspective transform matrix. Brush stroke changed under hover. The observed video played near the card and paused offscreen, with a poster present. |
| Services | All eight badges became active at the end of the draw and reset when scrolling back. Desktop and mobile path choices measured different lengths. |
| Execution Principles | Touch produced 0 → 1 → 2 → 3 → 4 → 0. Enter advanced the active card, a 12-activation burst committed one transition, and reduced motion allowed immediate change without resting rotation. |
| Route lifecycle | During FAQ transitions two departures and returns reset the FAQ to Services. The home trigger count dropped to zero while away and returned to nine unique IDs. |

## Browser telemetry

Chrome measured both Services path copies at 9,819.133 SVG units on desktop and 3,091.508 on mobile with getTotalLength. The inventory was one About reveal, one Showcase marquee velocity trigger, six Showcase card triggers and one Services path trigger. Phase 13 adds no trigger instances. The home return inventory contained no duplicate IDs.

The [regression measurements](verification/interactions/regression.json) record observed values. In a separate run, Chrome blocked the desktop Hero and video-card URLs. Their 1,280 px and 720 px posters loaded. The Showcase video used preload none and had ready state 0 at first entry. Reopening at phone width selected the mobile Hero source. These intentional failure requests are separate from the clean FAQ network run. See the [media fallback results](verification/interactions/media-regression.json).

The contact control was checked against the configured mailto action. Launching an external mail client and pixel-level comparison of earlier-section breakpoint transitions remain unverified.


