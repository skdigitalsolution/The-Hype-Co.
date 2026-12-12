# Browser and performance verification

The verification matrix uses 1920 × 1080, 1440 × 900, 1280 × 800, 1024 × 768, 992 × 800, 768 × 1024, 767 × 844, 430 × 932, 390 × 844, 375 × 812, 320 × 568 and 568 × 320. The footer follows `home-faq` at each size with zero document horizontal overflow (`doc[0] === doc[1]`). The modal uses full viewport height (`hype-scroll-locked` coordinated through `InteractionProvider`), and its heading, form and scroll container showed zero horizontal overflow across all 12 viewports.

Chrome checked validation and focus, encoded draft contents without activating the mailto link, mocked the clipboard for the copy test, and verified draft retention across closing and reopening. The simulated enquiry included an international name, a long brief, reserved URL characters and a UK-format telephone number. A subsequent valid draft selected Other / Not Sure and omitted the optional telephone. See the [empty-form validation](verification/forms/1440x900-required.png) and [prepared draft](verification/forms/1440x900-draft.png).

Native zoom at 100%, 125%, 150% and 200% kept the Close control and email preparation reachable. The enlarged-text run at 320 × 568 was separate from the native zoom run. See the [zoom records](verification/accessibility/native-zoom.json) and [enlarged-text capture](verification/accessibility/320x568-enlarged.png).

## Runtime and lifecycle measurements

- **Preview run (`4173`, [browser-4173.json](verification/interactions/browser-4173.json)):** `20` initial network requests, `0` console errors (`console: []`), `0` failed requests (`network: []`); `20` consecutive modal open-close cycles completed at `1440 × 900` (max cycle `1498.47 ms`) and `390 × 844` (max cycle `1606.11 ms`) alongside `mobileHandoff`, `interruptionAndFocus`, `resizeScrollAndPreference`, and `faqRouteAndReload` passing.
- **Dev run (`5182`, [browser-5182.json](verification/interactions/browser-5182.json)):** `106` initial network requests, `0` console errors (`console: []`), `0` failed requests (`network: []`); `20` consecutive modal open-close cycles completed at `1440 × 900` (max cycle `1600.72 ms`) and `390 × 844` (max cycle `1840.84 ms`) with all interactive, form, focus, and route assertions passing.

## Build and bundle verification

Phase 13 reported 85.46 kB raw / 24.81 kB gzip application JavaScript and 57.85 kB raw / 12.20 kB gzip application CSS.

| Asset / Bundle | Phase 14 raw / gzip | Change from Phase 13 raw / gzip |
| --- | --- | --- |
| `dist/index.html` | 1.42 / 0.60 kB | — |
| Application JavaScript (`index`) | 95.07 / 27.83 kB | +9.61 / +3.02 kB |
| Application CSS (`index`) | 68.30 / 14.12 kB | +10.45 / +1.92 kB |
| Vendor bundles (`react`, `gsap`, `lenis`, `rolldown`) | 306.04 / 158.47 / 22.16 / 0.59 kB | Unchanged |

Clean post-edit automated verification (`npm run format`, `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build`, built in `1.1–5.7 s` with zero warnings or new dependencies) passed cleanly across the repository.
