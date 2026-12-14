# Phase 21 — Existing Page Regression Verification

## 1. Automated Cross-Route Regressions (`phase21-qa-report.json`)
| Route | Verified Checks | Observed Outcome |
| :--- | :--- | :--- |
| `/` (`HomePage`) | Title, `overflow`, `footerCount` | `The Hype Co. \| Events, Exhibitions & Experiences`, `overflow: false`, `footerCount: 1` |
| `/about` (`AboutPage`) | Title, `overflow`, audience modal open/close | `About Us \| The Hype Co.`, `overflow: false`, `dialogOpens: true` |
| `/services` (`ServicesPage`) | Title, `overflow`, `featureCount`, live CTA sync | `Event & Exhibition Services \| The Hype Co.`, `overflow: false`, `featureCount: 8`, live `Explore Service` links for `SRV-01`, `SRV-02`, `SRV-03` (`0` for `SRV-04`–`SRV-08`) |
| `/services/events-live-experiences` | Title, `overflow`, `h1Count`, `footerCount`, Related `SRV-03` link | `Events & Live Experiences \| The Hype Co.`, `overflow: false`, `h1Count: 1`, `footerCount: 1`, Related `SRV-03` links directly to `/services/experiential-marketing-brand-activations` |
| `/services/exhibitions-trade-shows-conferences` | Title, `overflow`, `h1Count`, `footerCount`, assembly `Stage 03`, Related `SRV-03` link | `Exhibitions, Trade Shows & Conferences \| The Hype Co.`, `overflow: false`, `h1Count: 1`, `footerCount: 1`, `stage3Pill: "Stage 03 of 06"`, Related `SRV-03` links directly to `/services/experiential-marketing-brand-activations` |
| `/services/mice-corporate-travel` | Honest placeholder (`SRV-04`) | `Scheduled Future Page \| The Hype Co.`, `noindex, nofollow`, heading `"Destination Not Yet Published"` |
