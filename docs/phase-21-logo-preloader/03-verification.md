# Verification

Production-build browser checks ran in local desktop Chrome and Edge through CDP. Browser viewport emulation is not physical-device testing; Safari and native device behavior were not tested in this phase.

- Fifteen first-session viewport sizes, 1920×1080 through 320×568 plus 568×320 landscape: no final overflow, retained lock, visibility flag or duplicate H1. See [responsive results](verification/regressions/responsive.json).
- Maximum final docking coordinate/dimension error across those sizes: 0.0096 CSS px. See [geometry results](verification/regressions/geometry-summary.json).
- Before/after Header and visible badge dimensions match exactly at 1440px and 390px: true.
- Chrome and Edge each passed ten six-route navigation cycles, six direct first-entry routes, completed-session reload, contact open/close and mobile menu/Escape checks. Reload requested zero animation layers. Runtime exception logs are empty.
- Reduced motion, failed image, missing Header target, resize during docking, blocked storage and stalled decoding all released the preloader and inert state. [Fallback results](verification/regressions/fallbacks.json) contain observation times, not exact completion durations. The early reduced-motion sample catches the existing Header entrance at opacity zero; the intro visibility flag has already cleared.
- Captured [desktop motion](verification/motion/signature-1440.mp4), [mobile motion](verification/motion/signature-390.mp4), before/after screenshots and background proof. MP4 files are browser screencast recordings, not performance benchmarks.

Nominal timeline is 2.6 seconds. Recorded navigation-to-completion samples span 2737–2850ms including startup/readiness overhead. Bounded readiness can extend the nominal sequence under slower conditions.

Final script exit codes and logs are stored in [checks.json](verification/regressions/checks.json). Format, typecheck, lint, format check and production build must all exit zero.
