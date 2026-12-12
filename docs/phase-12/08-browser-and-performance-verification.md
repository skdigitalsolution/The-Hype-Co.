# Browser and performance verification

Chrome DevTools Protocol exercised the Vite development server and production preview. Both builds rendered the same card dimensions across the eleven requested viewports. Document scroll width matched the layout viewport at 1920, 1440, 1280, 1024, 992, 768, 767, 430, 390, 375 and 320 px. The active card measured 1,101 × 598 px at 1920, 823 × 447 px at 1440, 561 × 305 px at 768 and 293 × 385 px at 390. The mobile card at 320 px measured 237 × 312 px. Desktop layout widths include Chrome's non-overlay scrollbar.

The browser verified stack order and layer indices after each transition. Development passed 20 consecutive desktop clicks and 20 emulated mobile taps. Production passed 20 consecutive desktop clicks and 20 emulated mobile taps in independent runs. The combined desktop-to-mobile preview run stalled on the first emulated tap after switching modes. The clean phone-width preview run verified the same pointer target and then passed all cycles. The desktop run and both development runs also checked wraparound, bursts of 12 activations, Enter, Previous and a change to reduced motion during flight. A separate regression run checked Space with visible focus, refresh, mobile menu open and close, two route unmount/remount cycles during an animation and a 200% root text-size override at 320 px. The enlarged card measured 749 px in both client and scroll height. This is a text-size test. Native browser zoom and physical touch hardware remain unverified.

See the [main Chrome results](verification/chrome-results.json), [isolated production mobile run](verification/preview-mobile-results.json) and [regression results](verification/regression-results.json).

## Performance

Headless development recorded 101 initial requests before the responsive and interaction pass. The combined preview run counted 20 before scrolling and resizing. Counts depend on caching and media visibility. The isolated mobile preview run counted 21 initial requests. Development and the isolated production mobile run both recorded zero browser console errors or warnings, zero failed requests and zero long tasks during their timed 20-transition windows. The longest recorded interaction from input dispatch to verified order was about 855 ms, including the 750 ms animation, event dispatch and polling. The largest individual layout-shift entry inside those windows, excluding recent-input entries, was about 0.0000032. Those per-entry values are distinct from a whole-page CLS metric.

## Services and earlier phases

Chrome measured both SVG path copies at 9,819.133 user units on desktop and 3,091.508 on mobile. Nine unique ScrollTriggers were present on the normal-motion desktop homepage. They reached zero on each of two client-side departures and returned to the same inventory after navigation back. The Services trigger progressed to 1 when scrolling past the path and returned to 0 when scrolling to the hero. Chrome observed playable hero video with a poster source, marquee pause/resume state, the About pin and six Showcase cards. This run spot-checked earlier features. It did not independently exhaust every hover, scroll and media path from previous phases.

## Build

The build figures below compare the final Phase 12 source with the recorded Phase 11 baseline of 74.20 kB JavaScript (21.35 kB gzip) and 49.57 kB CSS (10.45 kB gzip).


| Application bundle | Phase 12 raw / gzip | Increase over Phase 11 raw / gzip |
| --- | --- | --- |
| JavaScript | 80.44 / 23.40 kB | +6.24 / +2.05 kB |
| CSS | 54.09 / 11.40 kB | +4.52 / +0.95 kB |

Vite reported a 1.12 s production bundling time. The final vendor assets were React 306.04 / 96.43 kB, GSAP 158.47 / 63.11 kB, Lenis 22.16 / 6.21 kB and the Rolldown runtime 0.59 / 0.35 kB (raw / gzip). Their hashes stayed stable across Phase 12 builds. Dependency metadata did not change. Complete Phase 11 vendor hashes are unavailable for a byte-for-byte comparison.

The repository's format, typecheck, lint, format check and build scripts all passed after the verification workspace was cleaned.
