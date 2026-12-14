# Release, accessibility and performance plan

## Metadata contract

Proposed title **About Us | The Hype Co.**

Proposed description **Learn about The Hype Co. and its approach to event management, exhibitions, brand activations and end-to-end production services.**

The letter supports the four fields and concept-through-delivery objective. Wording requires approval. Currently src/config/seo.ts returns Scheduled Future Page and noindex, nofollow for this path. Later add an APP_ROUTES.ABOUT branch in getRouteSeoMeta before fallback. RootLayout’s useRouteSeo updates title, description and robots on navigation. Keep About noindex, nofollow until page approval, validated HTTPS VITE_SITE_URL and explicit VITE_ENABLE_INDEXING=true. Preserve disallow in the pre-release robots output. No sitemap entry now.

vite.config.ts generates shared HTML at build time. Before release verify direct-request HTML as well as the hydrated DOM. With an approved origin, ensure About has its own canonical and og:url, matching title, description, Twitter and approved sharing image. Prevent stale Home metadata in either direction. Use route-aware HTML generation for non-JS crawlers if required. With no domain omit absolute links and fabricated schema. Recheck fallback URLs stay excluded. See [Phase 16](../../phase-16/07-technical-seo-and-metadata.md).

## Acceptance tests by region

|Region|Semantic and input requirements|Motion and reflow fallback|
|---|---|---|
|Shell|Skip link reaches existing main, focus newly loaded content appropriately. Keyboard and touch menu, native dialog Escape, Tab containment and return to opener or menu toggle|No duplicate lock or loader. Visible focus stays below fixed header|
|1|One H1 across both phrases. Separate readable labels. Hide decorative strokes from AT. Keep an intact accessible name when splitting|Immediate visible title, no masking if JS fails. Allow additional lines and enlarged tags|
|2–3|Each article has H2 followed by prose in DOM order. Decorative art aria-hidden and focusable false. Give meaningful photos contextual alternatives|Show full path or omit it. Stack art and copy before text becomes tiny|
|4|H2 with list and H3s. Static cards have no tab stop or hover-only information|Single column at narrow widths. No clipped copy or hidden biography|
|5|H2, visible stock caption, concise unique alt or empty alt for decoration. Hide inert clones. Label a keyboard and touch pause/resume button with visible focus and state|Pause both rows together, persist choice through overlay changes. Reduced motion uses a static wrapping list|
|6|H2 and ordered list of H3 prompts. Progress lines decorative. No click implied|Disable sticky and scrubbing for reduced motion or insufficient height. Measure content after zoom. Every answer stays readable|
|7|H2 and plain service list. Only real CTA is actionable. Support Enter, Space and tap|Multiline labels, no magnetic effect required on touch|
|8|Reuse Footer heading, navigation and direct contact links. Check contrast and focus on orange|No forced viewport clipping. Allow stacked links and wrapping email|

Test at all eleven widths, 200% text, 200% and 400% browser zoom, 320 CSS px reflow and 568×320 landscape. Check keyboard-only, screen reader heading count, touch, focus visibility and motion preference changes. Target 44px controls. Test normal text at 4.5:1 and large type/essential UI at 3:1. Use black on orange and black or #c03f00 on cream where needed. Retain Phase 16 caption treatment. Avoid copying small story text and low-contrast reference colours.

## Performance experiment

[Phase 16 baseline](../../phase-16/16-phase-16-completion-report.md) records application JS 97.11/28.58 kB raw/gzip and CSS 68.40/14.14 kB. Local median LCP was 1068 ms desktop and 712 ms emulated mobile, initial desktop transfer about 2.81 MB. The production audit was clean then. These are comparison points only.

1. Compare cold production builds for Home alone, direct About and Home → About. Check chunk initiators, LCP element, layout shift, blocking time and transfer over five comparable runs per device. Require zero About-only media requests on initial Home. Inspect existing index.html hero poster preloads on direct About before changing any shared hints.
2. Reuse four font faces. Reserve intrinsic media space and deliver a sizes-driven WebP at 480, 768, 1280 or 1920 where relevant. Prefer lightweight original SVG for the first paint. Only prioritize a measured LCP image. Lazy-load the gallery near entry.
3. No autoplay video is needed. If subsequently approved, show the poster first, choose one optimized MP4, preload none until eligible, mute and play inline. Pause offscreen, while hidden, locked or covered, and when requested. Handle rejected playback with the poster and never resume over explicit pause.
4. Repeat route changes and orientation changes. Check trigger counts, heap, listeners, scroll reset, modal reopening, tab visibility, orphan playback and duplicate requests. Recheck type, lint, production build and runtime dependency audit at implementation QA.
