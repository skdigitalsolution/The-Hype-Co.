# Responsive implementation

| Width | Heading | Media frame |
| --- | --- | --- |
| 992 px and above | Two lines with the final phrase on line two | 82 vw, capped at 100 rem, 9:4 |
| 768–991 px | Three phrase lines | 82 vw, 9:4 |
| 480–767 px | Three phrase lines with mobile header offset | Horizontal gutters, 16:9 |
| Below 480 px | Three phrase lines with mobile header offset | Horizontal gutters, 5:4 |

Production Chrome captures cover 1920 × 1080, 1440 × 900, 1280 × 800, 1024 × 768, 992 × 900, 768 × 1024, 767 × 900, 430 × 932, 390 × 844, 375 × 812 and 320 × 568. All had one H1 and no horizontal page overflow. A mobile-to-desktop resize preserved the current video URL and eight word wrappers. The 480–767 px media ratio was refined after the first visual pass to limit the height of the frame just below the desktop navigation breakpoint. [Desktop](verification/desktop) · [Tablet](verification/tablet) · [Mobile](verification/mobile)

| Capture | H1 size | Media top | Media width × height | Hero height |
| --- | ---: | ---: | ---: | ---: |
| 1920 × 1080 | 149.3 px | 503.5 px | 1574.4 × 699.7 px | 1299.2 px |
| 1440 × 900 | 112 px | 380.5 px | 1180.8 × 524.8 px | 977.3 px |
| 768 × 1024 | 103.1 px | 423.7 px | 629.8 × 279.9 px | 742.0 px |
| 390 × 844 | 56.2 px | 310.0 px | 358.0 × 286.4 px | 628.4 px |
| 375 × 812 | 54.0 px | 301.1 px | 343.0 × 274.4 px | 607.5 px |

Chrome reported a header height of 99.2 px at 1920 and 74.4 px at the other comparison sizes. The measured rotated badge widths were about 94, 123 and 133 px at 1440, and 73, 102 and 112 px at 390. [Full element rectangles](verification/chrome-results.json)
