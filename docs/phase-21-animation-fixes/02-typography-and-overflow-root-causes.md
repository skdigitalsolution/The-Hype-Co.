# Typography and overflow root causes

Reviewed tokens.css, typography.css, layout.css, reset.css, font declarations, component headings, SplitText masks and responsive rules. Barlow Condensed and DM Sans report loaded in runtime font checks. Existing global type scale, colors, weights and media containers are unchanged. Neither font replacement nor a global heading-size reduction was necessary.

Showcase truncate utilities really clipped captions even though page scrollWidth passed. The PR service node's 3–5px internal scrollWidth excess is a narrow lockup/glyph-bearing effect within the intended section, not a page-level overflow. It remains visible; meaningful content was not clipped to conceal it. Marquee tracks and the Services horizontal navigator intentionally extend beyond their clipped/scrollable viewports.

At 320px with 32px root text, real failures included: Home pill rows wider than the composition, implicit manifesto grid minimum driven by a long pill, Showcase/Services title minima, narrow process-copy grid children, nowrap Services/detail stickers, long detail section words and the Footer contact grid's implicit minimum track. Corrected their specific constraints and allowed natural wrapping. Footer navigation/contact retain the same visual arrangement at ordinary text sizes; no new layout template.

No new global overflow-x:hidden or clipping rule was added. Existing main/marquee/media containment remains. Fixed viewport widths, scrollbar width and global font tokens were investigated but not blamed without evidence. Final normal-motion matrix checks both document overflow and heading scrollWidth. Enlarged static checks separate settled geometry from intentionally transformed offscreen entrance cards.

Additional verified fit cause: the inline About link inherited an anonymous line box from the 79px manifesto font. Making the existing link block-level removes that unintended line height without changing its text size or specified margin. At 1440?768 the baseline copy was 602px tall with no reveal trigger; the final copy is 530px tall with an active pin/reveal. See verification/regressions/link-fit.json.
