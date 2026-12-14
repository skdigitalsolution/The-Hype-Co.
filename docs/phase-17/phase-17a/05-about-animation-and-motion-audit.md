# Motion audit · recorded versus inferred

[Desktop arrival](references/animations/1440-arrival.mp4) · [down](references/animations/1440-fresh-down.mp4) · [up](references/animations/1440-fresh-up.mp4) · [Phone arrival](references/animations/390-arrival.mp4) · [down](references/animations/390-fresh-down.mp4) · [up](references/animations/390-fresh-up.mp4)

These are Chrome viewport frames encoded at 8 fps. Scroll position was advanced programmatically in steps and held at the end. Desktop traces reach 0 → 7722 → 0 and phone 0 → 6274 → 0. The clips show ordering and intermediate states. Frame capture latency and scripted travel make playback unsuitable for measuring durations or native inertia. Filenames with sequence are excerpts, fresh denotes a fresh load at target size, and numbered JPGs sample every fourth recorded frame.

## Measured scroll behaviour

Offsets below are CSS px, desktop 1440×900 then phone 390×844. No registered trigger reported a pin in either sample. Rules have CSS sticky positioning. A global unlabelled trigger spans the travel distance. Its function is unverified.

|Owner|Start → end desktop / phone|Change and return behaviour|
|---|---|---|
|Story and team container, two scrubbed tracks|94–3218 / −190–2185, scrub 0.8|Orange stroke grows through both illustrations, ground transitions toward team orange. Retreat retracts the stroke and clears the background. At phone y0 the stroke is already partly drawn|
|Story 1|609–1966 / −89–813|Label, masked heading, illustration and body enter. Phone first panel is already triggered on arrival|
|Story 2|1521–2838 / 176–1077|Mirrored composition enters in the same order. Non-scrubbed text stays revealed on observed return|
|Rules progress 1–4|4926–5296, 4836–5576, 5196–5856, 5556–6136 / 3360–3702, 3276–3992, 3614–4282, 3951–4571|Scrub true. Divider expands horizontally, rows stick and overlap, labels accumulate. First divider scaleX returns from 1 to 0 going up|
|Rule text 1–4|4728–5736, 5061–6096, 5421–6456, 5781–6816 / 3175–4120, 3487–4458, 3825–4795, 4162–5133|Character masks rise and supporting lines follow. First heading remains revealed on return. No measured height tween required to explain stacking|
|Footer|7002–8622 and 6822–7722 / 5599–7118 and 5430–6274|Heading rises through masks and remains revealed after return. Second trigger effect unresolved. Some configured ends exceed reachable travel|

## Timing evidence

[Desktop runtime samples](references/measurements/1440-detail.json) and [phone samples](references/measurements/390-detail.json) contain observed GSAP animation metadata. Times are seconds. The times arrays give owner, timeline duration, then children with target, start, aggregate duration including stagger, ease and numeric stagger. A null value means unavailable. Scrubbed timeline units do not give elapsed playback time.

- Story timelines measure 1.10 and 1.16 desktop, 1.28 and 1.34 phone. Label starts at 0 for .45 power2.out. Heading starts at .05, back.out(1.7), .08 stagger. Illustration starts at .10 for .85 back.out(2.2). Body starts at .15 with .06 line stagger, power2.out. Desktop first heading moved from about +47px through a small overshoot to zero.
- Rules measure 1.25, 1.125, 1.175 and 1.275. Heading back.out(1.7), .025 character stagger. Paragraph follows at .12, back.out(1.4), .08 line stagger. Footer heading aggregate 1.0, back.out(1.6), .1 line stagger.
- Samples store scroll Y followed by path, story wrapper, orange heading layer, two sliders and footer lines. Each style tuple contains dash array, transform, opacity, clip path and background. At desktop y0 the first dash was about 5.4px, at y2934 about 5395px. Phone starts near 2262px. The two sliders continue at fixed scroll, moving in opposite directions. At y4247 desktop their offsets change by about −90 and +90px between successive samples. The direction changes seen on reverse travel do not establish an exact velocity formula.

## Entrance and interactive motion

For the following states duration, easing and stagger are unverified unless stated. They are independent of a measured scroll range, pin or scrub. Use visual order only.

|State and trigger|Initial → final, exit and responsive evidence|
|---|---|
|Direct arrival|Blush loader draws central mark, orange curved sweep clears to cream. Masked heading moves upward from +147.2px desktop or +58.9px phone through overshoot to zero. Tilted black labels grow, supporting text and illustration appear. Two labels. No scroll replay seen|
|Header|Pointer crosses a pill and the highlight changes. Mobile tap shows a blush drawer and stacked right-aligned links, toggle becomes close. Phase 06 provides the existing hover implementation. Exact live hover curve unverified|
|People|Desktop click or touch opens a centred pale profile over the row, image left and details right, stacked on phone. Close returns to cards. No confirmed flip, custom cursor or mandatory hover state|
|Moodboard|Two continuously translating tracks wrap through repeated squares. Pointer sample does not establish a reliable pause control. Duplicate heading layer exists. Exact colour mask trigger unverified|
|Scope|Pointer fills an outline orange with contrasting label. Pointer exit clears it. Tap can leave a highlighted state on phone. No navigation confirmed from the tested pill|
|Contact|CTA launches curved orange coverage, staggered text and artwork settle, close restores page. Phone test includes drawer handoff. Confirmed at top, other origins unverified|

The DOM shows line and character wrappers consistent with split text. It does not establish the plugin behind every reveal. No confirmed video transition, perspective flip, dedicated cursor, separate parallax layer or MotionPath follower. Avoid adding them by analogy with Home.

## Playback index

In [animations](references/animations/) use the 1440 or 390 prefix with -sequence-story, -sequence-portraits, -sequence-rules and -sequence-footer for scrolling excerpts, or -fresh-team, -fresh-gallery, -fresh-range and -fresh-contact for focused MP4s. Matching -trace.json files record pathname, document time origin, wrapper Y, then loader, first hero line, tag, path, story line, team card, gallery selectors, first rule character, progress, capability and contact styles as display, opacity, transform, dash offset and rounded Y. Use detail samples for distinct gallery rows. Some trace selectors can resolve to the same row.
