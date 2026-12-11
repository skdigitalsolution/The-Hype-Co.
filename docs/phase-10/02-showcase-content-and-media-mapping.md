# 02 — Showcase Content, Media Inventory & Licensing Review

## 1. Content Framing Strategy ([showcaseContent.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/showcaseContent.ts))
Because genuine Hype Co. portfolio photography/case studies have not yet been supplied, the Showcase uses honest capability and event atmosphere framing rather than fake client names or case-study links:
- **Section Eyebrow:** `Capabilities • Atmosphere`
- **Monumental Heading:** `Experience / The Hype` (provisional pending client approval)
- **Footer Disclosure:** `"Illustrative stock photography and footage previewing the service atmospheres of THE HYPE CO."`
- **Card Semantics:** Non-navigating `<article>` elements (not clickable `<a href>` cards pretending to open real projects).

## 2. Marquee Media Mapping (`SHOWCASE_MARQUEE_TILES`)
| Tile ID | Asset ID | Production Path | Orientation / Kind |
| :--- | :--- | :--- | :--- |
| `mq-01` | `VID-04` | `assets/videos/events/dj-stage-720p.mp4` + `dj-stage-poster.webp` | `16:9` lazy muted video (`crop cover`) |
| `mq-02` | `IMG-01` | `corporate-event-auditorium-{480,768,1280,1920}w.webp` | `3:2` responsive WebP |
| `mq-03` | `IMG-03` | `indian-wedding-stage-{480,768,1280,1920}w.webp` | `3:2` responsive WebP |
| `mq-04` | `VID-08` | `assets/videos/festivals/festival-audience-720p.mp4` + `festival-audience-poster.webp` | `16:9` lazy muted video (`crop cover`) |
| `mq-05` | `VID-09` poster | `assets/posters/cultural-night-event-poster.webp` | `9:16` static poster frame |
| `mq-06` | `IMG-05` | `media-press-coverage-{480,768,1280,1920}w.webp` | `3:2` responsive WebP |

## 3. Showcase Grid Cards & Publishing Review Flags (`SHOWCASE_CARDS`)
| Card | Service Category & Subtitle | Primary Asset (Local Path) | Hover Poster Asset (`lazy on hover`) | Publishing Review Note |
| :--- | :--- | :--- | :--- | :--- |
| `01` | Events & Live Experiences — Keynotes & Stage Productions | `IMG-01` (`corporate-event-auditorium-*w.webp`) | `VID-05` (`concert-audience-poster.webp`) | Clean commercial Pexels auditorium; zero branding conflicts |
| `02` | Weddings & Social Celebrations — Bespoke Stage & Floral Design | `IMG-03` (`indian-wedding-stage-*w.webp`) | `VID-12` (`indian-wedding-gold-poster.webp`) | Clean Indian wedding decor; zero branding conflicts |
| `03` | Cultural & Concert Nights — High-Energy Live Productions | `VID-09` (`cultural-night-event-720p.mp4` + `cultural-night-event-poster.webp`) | `VID-11` (`concert-confetti-poster.webp`) | Native `9:16` portrait clip; clean visual presentation |
| `04` | Exhibitions & Activations — On-Ground Brand Engagements | `IMG-02` (`indian-event-booth-*w.webp`) | `VID-03` (`gala-party-poster.webp`) | **Review Flag:** Street kiosk proxy (`IMG-02`) with public stall text; illustrative only |
| `05` | Sports & Entertainment — Stadium Scale Crowd Energy | `IMG-04` (`hyderabad-cricket-stadium-*w.webp`) | `VID-08` (`festival-audience-poster.webp`) | **Review Flag:** Stadium boundary signage visible (`IMG-04`); no sponsor link implied |
| `06` | PR & Media Engagement — Press Briefings & Live Coverage | `IMG-05` (`media-press-coverage-*w.webp`) | `VID-13` (`illuminated-event-stage-poster.webp`) | **Review Flag:** Broadcast mic logos visible (`IMG-05`); illustrative category only |
