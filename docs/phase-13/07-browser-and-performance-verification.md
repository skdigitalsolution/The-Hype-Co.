# Browser and performance verification

Chrome exercised development and production preview at 1920 × 1080, 1440 × 900, 1280 × 800, 1024 × 768, 992 × 800, 768 × 1024, 767 × 844, 430 × 932, 390 × 844, 375 × 812 and 320 × 568. The document scroll width matched the layout width in every case. Chrome's non-overlay scrollbar reduced desktop layout width by 15 px.

| Production preview | FAQ section | FAQ column | First question, open | First answer |
| --- | --- | --- | --- | --- |
| 1920 × 1080 | 1905 × 1393 | 1071 × 1051 | 600 × 79 | 728 × 196 |
| 1440 × 900 | 1425 × 1052 | 801 × 793 | 449 × 60 | 545 × 148 |
| 768 × 1024 | 753 × 1002 | 423 × 858 | 293 × 75 | 317 × 203 |
| 390 × 844 | 390 × 1063 | 374 × 757 | 299 × 69 | 322 × 175 |
| 320 × 568 | 320 × 1086 | 304 × 804 | 243 × 69 | 261 × 218 |

Dimensions are CSS pixels. Section height follows the displayed answer and question wrapping. The development and production layouts agreed on the tested widths and panel heights. At the tablet breakpoint, an in-progress question-width transition accounted for a 3 px difference in the snapshot.

Both builds passed 32 consecutive clicks at 1440 × 900 and 32 consecutive emulated taps at 390 × 844. Each run covered all eight questions and checked the visible and inert states, panel associations and natural settled height after every switch. Rapid activation, active reselection, resize in flight, preference changes, Tab, Enter, Space and focus-visible also passed. Chrome's native 100%, 125%, 150% and 200% Page zoom and a separate 200% root text override were checked. See the [interaction results](verification/interactions/browser.json), [focus capture](verification/accessibility/1440x900-focus.png), [enlarged text capture](verification/accessibility/320x568-enlarged.png) and [zoom measurements](verification/accessibility/native-zoom.json).

## Runtime measurements

Before the responsive pass, Chrome recorded 103 development requests and 15 production preview requests. These are navigation-window counts and vary with cache and lazy media visibility. There were zero unexpected HTTP failures, console errors or warnings in those runs. All four timed interaction windows recorded zero long tasks and zero layout-shift entries without recent input. The largest input-to-verified-state sample was about 596 ms, including the 450 ms reveal, the test's settlement wait and browser inspection overhead.

## Bundle verification

The Phase 12 reference is 80.44 / 23.40 kB application JavaScript and 54.09 / 11.40 kB application CSS, raw / gzip.

| Application bundle | Phase 13 raw / gzip | Change from Phase 12 raw / gzip |
| --- | --- | --- |
| JavaScript | 85.46 / 24.81 kB | +5.02 / +1.41 kB |
| CSS | 57.85 / 12.20 kB | +3.76 / +0.80 kB |

The clean production bundling pass took 1.87 s in Vite. React (306.04 / 96.43 kB), GSAP (158.47 / 63.11 kB), Lenis (22.16 / 6.21 kB) and the Rolldown runtime (0.59 / 0.35 kB) retained the Phase 12 asset hashes. Format, typecheck, lint, format check and build all passed. The FAQ adds no external asset requests or dependencies.
