# Browser and performance verification

Production desktop Chrome covered all requested viewport widths. The 992 and 767 px targets used a height of 900 px. Development Chrome also rendered the 1440 px view with one marquee path and a working hero. All captures are actual browser output.

| Viewport | Type | Orange band | Cycle width | Speed along path |
| --- | ---: | ---: | ---: | ---: |
| 1920 × 1080 | 96.0 px | 187.2 px | 1347.3 px | 67.4 px/s |
| 1440 × 900 | 73.4 px | 143.2 px | 1030.7 px | 51.5 px/s |
| 1280 × 800 | 65.3 px | 127.3 px | 916.2 px | 45.8 px/s |
| 1024 × 768 | 52.2 px | 101.8 px | 732.9 px | 36.6 px/s |
| 992 × 900 | 50.6 px | 98.7 px | 709.9 px | 35.5 px/s |
| 768 × 1024 | 39.2 px | 76.4 px | 549.6 px | 27.5 px/s |
| 767 × 900 | 39.1 px | 76.3 px | 549.0 px | 27.4 px/s |
| 430 × 932 | 25.8 px | 45.2 px | 362.1 px | 18.1 px/s |
| 390 × 844 | 23.4 px | 41.0 px | 328.3 px | 16.4 px/s |
| 375 × 812 | 22.5 px | 39.4 px | 315.8 px | 15.8 px/s |
| 320 × 568 | 22.0 px | 38.5 px | 308.8 px | 15.4 px/s |

Each loop ran continuously for over 32 seconds at 1440 and 390 px. The sampled offset wrapped through at least one full 20-second cycle at each size. The recorded desktop motion and repeated text coverage show the band staying filled. Screenshot edges intentionally crop the words entering and leaving the track.

Chrome verified pause and resume, offscreen suspension, repeated resize, phase retention across desktop-to-mobile resize, homepage refresh, route return and no horizontal document overflow. The 320 px reduced-motion test returned the complete static tagline with measured glyph bounds of approximately x 4–301 inside a 305 px client width. The reduced-motion hero retained its poster with zero split words and no video. Rapid wheel input on the mobile-sized viewport kept Lenis active. Physical touch-device behavior was not tested.

The preloader completed, the hero used eight split words and three pills, and the 4 px video frame, poster and playing 720p asset were present. Desktop navigation hover and the magnetic transform responded to pointer input. Escape closed the mobile drawer, released the lock and returned focus to its toggle. The runs logged zero unexpected page errors and no failed asset requests.

| Bundle | Phase 07A raw | Phase 08 raw | Change |
| --- | ---: | ---: | ---: |
| Application JavaScript | 35,382 B | 38,311 B | +2,929 B |
| Application CSS | 36,111 B | 37,559 B | +1,448 B |
| React, GSAP, Lenis and runtime | 487,266 B | 487,266 B | 0 B |

Cache-disabled full page transfers were approximately 2.73 MB desktop and 2.69 MB mobile, including existing hero media. The CSS reuses Barlow Condensed 800, already loaded by the hero. The marquee adds no font, image, video or dependency requests. The Windows command launcher ran the existing format, typecheck, lint, format check and build scripts successfully.

[Chrome telemetry](verification/chrome-results.json) · [Targeted resize and offscreen checks](verification/targeted-checks.json) · [Desktop captures](verification/desktop) · [Tablet captures](verification/tablet) · [Mobile captures](verification/mobile) · [Motion recording](verification/animations/marquee-motion.mp4)
