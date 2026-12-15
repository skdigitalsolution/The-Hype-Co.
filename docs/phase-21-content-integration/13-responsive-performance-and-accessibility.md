> **Subsequent design-lock amendment:** The background-video hero treatment described below has been superseded. The original editorial hero and separate cinematic video frame are restored. See [the amendment](16-global-design-lock-amendment.md) and [current design policy](../GLOBAL-DESIGN-LOCK.md). Measurements below describe the earlier build.

# Responsive, performance and accessibility verification

Controlled local production preview: http://127.0.0.1:4179, Chromium 1255 on Windows, 15 December 2026. No public deployment. Evidence files are relative to this directory.

## Responsive and native zoom

Both modified pages were scrolled through their sections at all fifteen requested sizes: 1920×1080, 1440×900, 1280×800, 1024×768, 992×800, 991×800, 768×1024, 767×844, 480×844, 479×844, 430×932, 390×844, 375×812, 320×568 and 568×320. Four other implemented routes were sampled at 1440×900 and 390×844. The 38 route/viewport records contain no horizontal overflow, one H1 and one Footer each. After correcting the added About link's inherited font size, all fifteen Home widths were checked again; link text stays 16px with no overflow. See verification/regressions/responsive.json and draft-and-final-reflow.json. No global overflow clipping was added.

Genuine Chrome page zoom succeeded with device emulation cleared. At a fixed outerWidth of 780, zoom 100/125/150/200% changed devicePixelRatio to 1/1.25/1.5/2 and innerWidth to 764/611/509/382. visualViewport.scale remained 1. Both Home and About reflowed without horizontal overflow. This is native page zoom, not CSS zoom, viewport resizing or pinch scaling. See native-zoom.json. The selected settings label alone was not used as evidence. Earlier phase zoom limitations are not repeated as successful measurements.

## Accessibility and interaction

One primary H1, meaningful H2/H3 hierarchy, semantic ordered process list, image alternatives from the existing registry and decorative aria-hidden SVG were checked. All eight new panel elements are opacity 1 under reduced motion; Home has zero video elements in that mode. New sections have no continuous motion or pinning. Cream hero text over a 64% black scrim keeps even a white underlying pixel near #5c5c5c, yielding approximately 6.2:1 contrast for #fdf8f5. Existing header regional text remains over cream. Actual frames were visually checked.

Explicit hero pause survives scrolling away/back; offscreen, contact overlay, mobile menu and document visibility pauses were verified. Foreground return resumes unless explicitly paused. Audience dialog opens, Escape closes and releases the lock. FAQ opens one item. Native focused-button Space activation advanced Quality to Safety; touch advanced the execution deck as well. An earlier synthetic Enter sequence did not produce a default activation and is retained as an inconclusive harness attempt, not a keyboard pass. See keyboard-final.json and keyboard-touch-visibility.json.

Existing service-stage controls selected exhibition stage 02 and activation stage 03. Contact CTA preselected SRV-03. A local draft name survived cross-route SRV-01→SRV-03 conflict and explicit switch. Mobile menu paused the hero and Escape closed it. Current form remains draft/email preparation; no submission was sent.

These are targeted DOM, visual and interaction checks, not a claim of complete WCAG conformance. Safari/Firefox, physical devices and live screen-reader testing were not performed. Automated zoom covered a narrow physical window rather than every OS/window combination. Focus appearance and inherited dialog architecture remain unchanged; a complete assistive-technology audit remains a release task.

## Performance

Three cold cache-cleared production loads per page/device before and after; 2.6-second observation window, unthrottled loopback. Mobile is viewport/device emulation, not real mobile hardware. Resource bytes exclude navigation HTML and represent Resource Timing transferSize, not a network packet capture. These synthetic results are not real-user metrics or Lighthouse scores.

| Build | Page | CSS width | Median LCP | Median FCP | Median CLS | Requests | Resource bytes | Playing videos |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| before | / | 1440 | 404 ms | 404 ms | 0.00008511 | 15 | 2,814,157 | 1 |
| before | / | 390 | 424 ms | 424 ms | 0.00000000 | 17 | 2,862,813 | 1 |
| before | /about | 1440 | 392 ms | 116 ms | 0.00001039 | 18 | 526,952 | 0 |
| before | /about | 390 | 352 ms | 108 ms | 0.00000000 | 18 | 466,712 | 0 |
| after | / | 1440 | 324 ms | 324 ms | 0.00008466 | 15 | 2,814,624 | 1 |
| after | / | 390 | 272 ms | 272 ms | 0.00000000 | 17 | 2,863,280 | 1 |
| after | /about | 1440 | 348 ms | 104 ms | 0.00001039 | 18 | 528,847 | 0 |
| after | /about | 390 | 328 ms | 96 ms | 0.00000000 | 18 | 468,607 | 0 |

Home's final recorded LCP element is the priority hero poster; About's is the conceptual portal image. Exact candidates are retained in performance/before.json, after.json and summary.json. One Home video and zero About videos played during initial observation. No extra hero media source was added. Small median variation does not establish a causal speed improvement; no material regression was observed. Deferred below-fold process imagery reuses existing responsive assets and adds no initial request count in these runs.

Build sizes: application JS 108.23→109.22 kB (gzip 32.46→32.75); shared CSS 65.41→66.38 kB; lazy About JS 13.17→17.92 kB (gzip 4.45→5.51); About CSS 8.21→10.00 kB (gzip 2.25→2.63). About remains lazy; Home does not load the new About route content. Existing service-detail chunks remain approximately 10.05/20.78/21.28 kB. See performance/chunks.json and regressions/build.log for actual artifact filenames and bytes.

## Lifecycle, errors and artifact

Ten complete same-document six-route cycles were checked with a persistent runtime token and direct census of the shared production ScrollTrigger module: 60 transitions, no duplicate trigger IDs, detached trigger elements, stale dialogs or locks. First/tenth counts are stable: Home 8, About 22, Services 18, Events 14, Exhibitions 11, Activations 12. See trigger-lifecycle.json. The initial attempt sampled the preloader lock too early; the final retest waits for completion and replaces that census. A separate 60-transition DOM/media sweep is in lifecycle.json.

The responsive/interactions run recorded zero Runtime.exceptionThrown events. Its 12 Network.loadingFailed events are explicitly canceled Media requests (ERR_ABORTED) during route/source/reduced-motion teardown; no non-canceled failure is represented as a pass. Decoded-image checks found no broken images in the samples. No memory-heap or observer-count claim is made.

All required npm scripts exited 0: format, typecheck, lint, format:check and build. On this PowerShell host npm.cmd was used because the npm.ps1 execution policy blocks the wrapper. Logs and checks.json contain the actual results. git diff --check passed. Final dist has 148 files, no source DOCX, internal docs, source-assets, tools, environment files or licence-proof directories. robots.txt retains Disallow: / and page metadata retains noindex, nofollow.

Full Home/About layouts are in verification/desktop and mobile; before/after sections and header snapshots in before/after; genuine paired captures in comparisons; actual screen-frame scroll recordings in animations. Recordings use CDP timestamps encoded to H.264; they are stepped browser scrolling, not invented animation boards or exact frame-rate benchmarks. A local recording encoder path error was corrected and all three final encodes exited 0.
