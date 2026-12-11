# Animation and scroll integration

A scoped GSAP tween changes the SVG text path's `startOffset` from zero to minus one measured phrase width, including the closing separator. It uses the existing 20-second marquee token and linear ease. Text travels left along the arc, so glyph positions and rotation follow the curve. The SVG attribute is necessary to move glyphs along the path. The shape itself is static.

The text is one SVG string with enough repeated phrases to fill the path and its overscan. A hidden measurement uses the real rendered font. ResizeObserver and font completion update the cycle and geometry. The tween retains its normalized phase during recalculation and is reverted on teardown. The previous phase is tracked in a ref without a frame-by-frame React render.

Preloader readiness allows motion. IntersectionObserver pauses offscreen work, document visibility pauses background work, and the button pauses at the current offset. Scroll brings the track into view and activates that visibility gate. There is no ScrollTrigger instance or independent frame loop in the marquee. The shared Lenis and ScrollTrigger bridge continues to handle the rest of the application.

[Movement recording](verification/animations/marquee-motion.mp4) · [Loop telemetry](verification/chrome-results.json)
