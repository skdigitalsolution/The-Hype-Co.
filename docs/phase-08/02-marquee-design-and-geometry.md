# Marquee design and geometry

[MarqueeSection](../../src/pages/home/MarqueeSection.tsx) reads the confirmed tagline from company configuration. Its single line says **EVENTS • EXHIBITIONS • EXPERIENCES**. Round bullets are part of the text pattern, with matching spacing around the cycle seam. The lettering is Barlow Condensed 800 in warm cream #FDF8F5 on primary orange #FF5400. The area above the path uses hero blush #F9E2E1. Warm cream below provides the next section's canvas.

The original quadratic centerline has a crest at 68% of the ribbon width and a left-to-crest rise of 13% of that width. The side tangents extend one word cycle plus one strip thickness past each edge. The edge tangents are approximately −20.9° and +10.2°. A constant-width orange stroke defines the band. An SVG fill above the same path and the cream section background below close the seam. All clipping is local to the ribbon.

The [CSS](../../src/pages/home/marquee.css) sets the type to `clamp(19px, 5.1vw, 96px)`, with thickness 1.95 times the font size. At widths up to 479 px, it uses `clamp(22px, 6vw, 28px)` and a thickness ratio of 1.75. Tracking is −0.01 em. The larger phone type brings the visible glyph height closer to the saved reference while the band stays near 40 px.

The homepage inserts the marquee immediately after the hero. The marquee owns the boundary spacing, overlapping the bottom blush padding by 12–36 px on wider screens. Phones add 16 px of blush before the crest. The hero media, radius, copy, motion and sources retain their Phase 07A implementation. The existing header, Lenis and preloader are shared.
