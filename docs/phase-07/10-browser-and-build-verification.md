# Browser and build verification

Local Vite development and production preview were exercised in desktop Chromium-based Google Chrome using DevTools Protocol. Each viewport capture used a CSS viewport at device scale factor 1. Mobile layouts were emulated by viewport width. Real-device Safari and touch behaviour remain unverified.

- Production responsive captures cover all 11 requested viewport widths.
- Animation frames cover preloader start and exit, hero entrance, heading and pill reveal, settled media, initial scroll and reduced motion.
- Same-session repeat navigation skipped the preloader. Home ran in development with StrictMode, and the development-only design system route rendered.
- Browser checks covered keyboard skip-link focus, mobile menu opening, Escape dismissal, focus restoration, scroll lock release, video pause, resize, desktop link hover, magnetic CTA transform and history navigation. Exact per-check results are in the Chrome log.
- Media requests completed and playback advanced in all normal captures. Autoplay denial and a simulated media failure were not exercised.
- DevTools recorded zero page exceptions or error log entries during the capture pass.
- The final checks ran through `npm.cmd run format`, `typecheck`, `lint`, `format:check` and `build`. The PowerShell script launcher is disabled on this system, so the Windows command launcher was used.

| Bundle | Before, raw bytes | After, raw bytes | Delta |
| --- | ---: | ---: | ---: |
| Application CSS | 33,857 | 35,753 | +1,896 |
| Application JavaScript | 40,233 | 35,378 | −4,855 |
| React, GSAP, Lenis and runtime combined | 487,266 | 487,266 | 0 |

Baseline sizes came from the existing `dist/assets` files before the build. The bundle reduction includes removal of the temporary verification page from the production route. Evidence includes still frames. An animation video recording was not produced. [Chrome log](verification/chrome-results.json)
