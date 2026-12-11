# ScrollTrigger pinning

The existing GSAP core and single Lenis provider drive this section. ScrollTrigger pins the stage at `top top`, with `pinSpacing: true`, `scrub: true` and `invalidateOnRefresh: true`. The scroll distance is 1.25 times viewport height for desktop and tablet and 0.90 times for mobile, clamped to 420–1440 CSS px. This is an implementation estimate informed by the observed pin. The real reference distance was unavailable.

The panel fits the safe header clearance and bottom padding inside the viewport before any pin is created. A minimum height of 100svh stabilizes the normal stage. Resize and content observation refresh the pin or switch to its static presentation when it no longer fits. A brief cream tail, clamped to 48–144 px, lets the page travel past the pin end even with the showcase absent.

Setup waits for preloader readiness and critical fonts. The owned GSAP context reverts its SplitText instance, animation and spacer at teardown or on a static fallback. The old shell-wide cleanup was removed because it could kill an active section trigger during hash or provider updates. Route ownership now sits with the section. Chrome observed one spacer while mounted and zero after navigating away. [Lenis integration](../phase-06/07-lenis-and-scrolltrigger-integration.md) · [Scroll recording](verification/animations/about-scroll.mp4)
