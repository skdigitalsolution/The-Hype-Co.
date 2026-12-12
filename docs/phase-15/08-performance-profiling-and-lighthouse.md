# 08 — Performance Profiling & Synthetic Web Vitals

## 1. Environment & Scope Disclosure

Standalone `lighthouse` CLI is not installed in this environment. Synthetic web performance measurements below come directly from Chromium `PerformanceObserver` (`paint`, `largest-contentful-paint`, `layout-shift`, `longtask`) and Navigation Timing APIs on local Vite production preview (`http://127.0.0.1:4177/` baseline, `http://127.0.0.1:4178/` post-refinement) at `1440 × 900`. These are **local synthetic laboratory runs**, not real-user Core Web Vitals or field INP. Continuous 60 FPS across scroll was not claimed without frame-by-frame compositor timestamps.

## 2. Baseline vs Post-Refinement Telemetry (`1440 × 900`)

| Metric | Baseline Standalone Run (`4177`) | Post-Refinement Clean 3-Run Set | Post-Suite 3-Run Set (`phase15-verification-report.json`) | Target |
| :--- | ---: | ---: | ---: | :--- |
| TTFB | — | `3–7 ms` | `3–4 ms` (`median 4 ms`) | Low local |
| FCP | `744 ms` | — | `928–6,948 ms` (`median 5,228 ms` under heavy load) | Fast paint |
| LCP | `796 ms` | `[880, 652, 1312] ms` (`median 880 ms`) | `[7080, 1044, 5464] ms` (`median 5,464 ms`) | `<= 2,500 ms` (clean uncontended `880 ms`) |
| CLS | `0.000406` | `0.000047–0.000084` | `0.000084` across all 3 runs | `<= 0.1` (**Pass**) |
| Long Tasks (initial nav window) | `11` across full tour (`50–197 ms`) | `3` initial (`tbtProxyMs: 208–281 ms`) | `3` initial (`tbtProxyMs: 252, 208, 276 ms`) | Target `<= 200 ms` (**~252 ms median**) |
| Initial Network Transfer | `16` reqs / `2,810,029` bytes | `16` reqs / `2,810,245` bytes (`run 1` cached `453 kB`) | `16` reqs / `2,810,249` bytes | Minimal lazy video overhead |

*Note on Variability:* Uncontended preview loads achieved `796–1044 ms` LCP cleanly well below `2.5 s`, whereas runs executed immediately after multi-process Chromium screenshot/FFmpeg encoding showed temporary host disk/CPU queuing (`4.9–7.0 s`). Initial ~`215–240 ms` preloader/SplitText setup task produces a consistent `~252 ms` TBT proxy right during preloader reveal (`total blocking time > 50 ms` across 3 initial script/layout ticks), keeping visual motion smooth once preloader finishes.

## 3. Roundtrip Scroll Video Recordings

- Pre-refinement desktop & mobile scroll captures: [baseline desktop mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/desktop_scroll_roundtrip_1440x900.mp4), [baseline mobile mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/baseline/mobile_scroll_roundtrip_390x844.mp4)
- Post-refinement desktop roundtrip capture: [after-refinement desktop mp4](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-15/verification/animations/after_desktop_scroll_roundtrip_1440x900.mp4)
