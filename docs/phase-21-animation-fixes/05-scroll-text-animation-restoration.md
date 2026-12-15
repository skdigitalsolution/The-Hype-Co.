# Scroll text animation verification

The baseline Home manifesto trigger was present and reversible at ordinary desktop/phone dimensions; its short-screen absence was caused by the fit-return path. The corrected trigger home-about-reveal exists in both fitting and non-fitting normal-motion layouts. Its 17 words start muted peach, advance through orange into black, while three orange pills enter at the existing staggered progress points. Reverse scrolling restores earlier colors and pill states.

Services intro words and all three detail introduction scrubs were inspected in the actual production runtime. They already initialize and progress correctly; their distinctive animations were preserved rather than rewritten. About line reveals, narrative DrawSVG, sticky question progress, purpose/process panels and body heading reveals also retain their separate behaviors. Homepage hero now has word masks; body line masks and original image/path reveals remain.

verification/scroll-progress/results.json records start/end, actual scrollY, requested and actual trigger/timeline progress, isActive, target colors/opacity/transforms, reduced-motion state, pill opacity and Home header/copy rectangles. PNGs and desktop/phone MP4s cover 0/25/50/75/100%, then 50/0 reverse samples for each scrubbed text section. About's one-time line entrances are time-based after scroll entry, not falsely described as percent-scrubbed. Recordings show actual browser frames, with capture timestamps and encoder status.

Exact reference easing and pin distance were not supplied by the archived evidence. Existing measured/estimated implementation timings are preserved and clearly distinguished from qualitative reference progression.
