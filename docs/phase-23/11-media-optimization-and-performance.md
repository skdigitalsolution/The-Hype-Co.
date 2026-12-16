# Media optimization and performance

Three new photographs have 480/768/1280/1920 WebP derivatives, responsive srcSet/sizes, intrinsic dimensions and below-fold lazy loading. Original JPEGs remain separate. Existing approved media is reused. Alternate wedding video: 1280×720, H.264, silent, fast-start, approximately 12.50 seconds; [probe](verification/performance/video-probe.json) verifies the streams and moov/mdat order.

Actual LCP, FCP, early CLS, initial resource URLs/transfer bytes and loaded video sources were recorded on six final loads per browser (three desktop, three mobile). Final observed ranges across both browsers: LCP 132–420ms; FCP 64–180ms; maximum early CLS 0.0152. Raw baseline and final records are in verification/performance. These are local, unthrottled observations with browser caching/range requests, not field-performance guarantees or a controlled multi-run baseline comparison. The brand curtain also means LCP is not the same as perceived usable-page time.

The largest practical finding was the legacy video payload; the selected alternate reduces file size by 70.7%. Actual initial requests use that alternate and do not load the manual social clip. Images within the browser's native lazy-load distance may be requested before they enter view. Initial transfer totals vary with cache/range behavior and remain recorded rather than normalized away.

JS/CSS chunk bytes and gzip sizes are in [chunks.json](verification/performance/chunks.json). GSAP/React vendor code is reused; wedding route code remains lazy. Playback checks confirm one active clip, offscreen/overlay/document-hidden pause, manual consent and reduced-motion posters. No new global performance engine was introduced.
