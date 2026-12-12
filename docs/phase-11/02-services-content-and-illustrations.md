# 02 — Services Content & Original Emblem Mapping

## 1. Confirmed Eight-Category Mapping

All eight categories in [servicesContent.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/servicesContent.ts) map directly to canonical entries in [services.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/data/services.ts) via `ServiceSlug`. Display headings split each category into balanced editorial lockups while full confirmed category titles and factual scope summaries are preserved via `.sr-only` inside `<h3>` headings.

| Order | Service ID | Confirmed Category Title | Visual Lockup (`wordBefore` + `wordAfter`) | Tilted Capsule Copy | Emblem Kind |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `SRV-01` | Events & Live Experiences | `Events &` / `Experiences` | `Launches, annual meets & live shows` | `events` |
| 2 | `SRV-02` | Exhibitions, Trade Shows & Conferences | `Exhibitions` / `& Conferences` | `Stall design, fabrication & trade shows` | `exhibitions` |
| 3 | `SRV-03` | Experiential Marketing & Brand Activations | `Brand` / `Activations` | `Experiential campaigns & roadshows` | `activations` |
| 4 | `SRV-04` | MICE & Corporate Travel | `MICE &` / `Travel` | `Meetings, incentives & corporate travel` | `mice` |
| 5 | `SRV-05` | Weddings & Social Celebrations | `Weddings &` / `Celebrations` | `Weddings, sangeet & social events` | `weddings` |
| 6 | `SRV-06` | Sports & Entertainment | `Sports &` / `Entertainment` | `Sporting events, concerts & cultural shows` | `sports` |
| 7 | `SRV-07` | Digital & Integrated Communication | `Digital` / `Communication` | `Integrated event & campaign communication` | `digital` |
| 8 | `SRV-08` | PR & Media Engagement | `PR & Media` / `Engagement` | `Press outreach & media coordination` | `pr` |

## 2. Factual Integrity & Licensing Compliance

- Zero invented guarantees, fake coverage claims, or unverified client/celebrity/media relationships appear in `SRV-07` or `SRV-08`.
- Header copy (`(What We Do)` / `Our Services`) and concise capsule copy remain provisional pending client sign-off.
- All eight badges rendered by [ServiceIllustration.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/ServiceIllustration.tsx) are bespoke inline geometric `<svg viewBox="0 0 64 64">` components built with Three-Color Hype Co. styling (`#F9E2E1` blush fill, `#FF5400` primary accent, `#000000` `2.4px` round strokes), introducing zero third-party illustration licensing dependencies.
