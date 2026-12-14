# performance and media verification

Five cold-cache local production loads per size used PerformanceObserver. Desktop median LCP 508ms, FCP 204ms, CLS .0000104, TTFB 8.2ms, resource transfer 462690 bytes, 15 resource requests. Phone emulation median LCP 384ms, FCP 172ms, CLS 0, TTFB 7ms, transfer 433640 bytes, 15 requests. The observer usually identified hero title or introductory text as final LCP. Raw element samples are retained in verification/performance/runs.json. Transfer totals exclude the navigation document. No CPU or network throttling was applied.

Long-task excess over 50ms medians were 81ms desktop and 59ms mobile. This is a diagnostic proxy across the capture window, not Lighthouse TBT. No Lighthouse score or field data was collected. No autoplay videos exist on About. The measurements include the configured session state and font cache behaviour, with browser cache cleared each run. Shared HTML still preloads the existing Home poster by media query on direct About entry, a small inherited inefficiency.

Final build app JS 100.12/29.84 kB raw/gzip, shared CSS 64.02/13.36 kB. About JS 13.63/4.92 kB and CSS 7.40/2.10 kB are separate lazy chunks. React, GSAP and Lenis vendor chunks remain unchanged. Phase 16 Home LCP and transfer cannot be directly compared to this differently scoped test. Home cold resource log confirms no About chunk or gallery-only poster request during Home entry.

The final clean build after removing the temporary browser profile reduced shared CSS to 64.02/13.36 kB. Earlier captured runs used the preceding build. The profile had contributed irrelevant class candidates during Tailwind scanning. Final route smoke validation follows the clean build.
