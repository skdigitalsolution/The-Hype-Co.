# Browser and performance verification

Production Chrome captured all 11 requested viewport widths. The 992 px and 767 px width targets were captured at 900 px height. Development Chrome also rendered the pinned view at 1440 × 900. Each settled production capture had 17 word wrappers, one pin spacer, three visible pills, all black manifesto words and no horizontal overflow.

| Viewport | Pin start | Pin end | Scroll distance | Type size | Manifesto rectangle |
| --- | ---: | ---: | ---: | ---: | --- |
| 1920 × 1080 | 1698 px | 3048 px | 1350 px | 106.6 px | 1252.1 × 554.1 px |
| 1440 × 900 | 1284 px | 2409 px | 1125 px | 79.9 px | 939.1 × 415.6 px |
| 1280 × 800 | 1153 px | 2153 px | 1000 px | 71.0 px | 834.7 × 369.4 px |
| 1024 × 768 | 958 px | 1918 px | 960 px | 56.8 px | 738.8 × 236.4 px |
| 992 × 900 | 934 px | 2059 px | 1125 px | 55.1 px | 715.7 × 229.0 px |
| 768 × 1024 | 945 px | 2225 px | 1280 px | 52.0 px | 676.0 × 216.3 px |
| 767 × 900 | 1155 px | 1965 px | 810 px | 56.0 px | 713.7 × 232.9 px |
| 430 × 932 | 860 px | 1699 px | 839 px | 38.7 px | 383.0 × 241.5 px |
| 390 × 844 | 792 px | 1552 px | 760 px | 35.1 px | 343.0 × 218.9 px |
| 375 × 812 | 768 px | 1499 px | 731 px | 33.8 px | 328.0 × 210.6 px |
| 320 × 568 | 693 px | 1204 px | 511 px | 30.0 px | 273.0 × 187.1 px |

Coordinates are rounded document scroll offsets from Chrome. Native scrollbars can reduce client width by 15 px. The portrait media source was loaded with a fresh mobile entry.

- Slow stepped scrolling and direct jumps drove the reveal. Going back to 25% restored a visible active color front and peach trailing words. The stage returned to static positioning past the pin end.
- PageDown advanced scroll. Emulated touch advanced from 1134 px to 1399 px. The fixed mobile drawer restored scroll from 1134 px to 1134 px after a transient 12 px offset during its open state. The word colors matched before and after.
- Refresh from mid-reveal returned to the existing homepage top and recreated the pin. Back and forward navigation removed, recreated and removed the spacer as the route changed. Viewport resizing preserved one 17-word instance.
- The preloader, hero entrance, matching 720p media and poster, 4 px frame radius, marquee movement and pause, desktop link hover, magnetic transform and reduced-motion fallbacks were exercised.
- Chrome logged zero unexpected errors and zero failed requests. No 50 ms long tasks were reported during the recorded scroll interval. These measurements are local Chrome results, without a physical mobile or throttled-device pass.

| Bundle | Phase 08 raw | Phase 09 raw | Change |
| --- | ---: | ---: | ---: |
| Application JavaScript | 38,311 B | 40,824 B | +2,513 B |
| Application CSS | 37,559 B | 39,340 B | +1,781 B |
| React, GSAP, Lenis and runtime | 487,266 B | 487,266 B | 0 B |

Cache-disabled page loads transferred 2,734,612 bytes on desktop and 2,687,080 bytes on mobile, including the existing hero video. The About section introduced no fonts, images, videos or dependencies. The production Vite transform and build completed in 1.37 s for the captured build. Format, typecheck, lint, format check and production build passed via the Windows npm launcher.

[Chrome results](verification/chrome-results.json) · [Responsive and enlarged-text checks](verification/targeted-checks.json) · [Recording](verification/animations/about-scroll.mp4)
