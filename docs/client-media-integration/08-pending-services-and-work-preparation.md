# Pending Services (`SRV-05..08`) & Work (`/work`) Media Archive Preparation

In accordance with `AGENTS.md` and `docs/GLOBAL-DESIGN-LOCK.md`, routes for `SRV-05` through `SRV-08` and `/work` have **not** been implemented or activated prematurely. Their categorized index and pre-qualified media assets are organized inside `public/assets/client-media/client-media-index.json` and `CLIENT_DOCUMENT_MEDIA_INVENTORY` (`src/data/assets.ts`) for rapid future consumption:

## 1. Pending Individual Service Pages (`SRV-05..SRV-08`)

- **`services/05-weddings` (`Weddings & Social Celebrations`):**
  - Pre-qualified client-document assets: `IMG-03` (`indian-wedding-stage`), `VID-12` (`indian-wedding-gold-1080p.mp4`), `VID-13` (`illuminated-event-stage-1080p.mp4`), `VID-14` (`ornate-event-venue-720p.mp4`), supplemented where needed by `PHOTO-BANQUET`.
- **`services/06-sports-entertainment` (`Sports & Entertainment`):**
  - Pre-qualified client-document assets: `VID-08` (`festival-audience-720p.mp4`), `VID-04` (`dj-stage-720p.mp4`), `VID-09` (`cultural-night-event-720p.mp4`), `VID-11` (`concert-confetti-720p.mp4`), plus flagged atmosphere options `IMG-04` (stadium) and `VID-10` (overhead concert stage) requiring explicit non-affiliation disclosures.
- **`services/07-digital-communication` (`Digital & Integrated Communication`):**
  - Pre-qualified client-document asset: `VID-07` (`dj-led-stage-720p.mp4` matrix LED screen booth). Still requires client-supplied real LED wall / digital activation photography for static multi-tile layouts.
- **`services/08-pr-media` (`PR & Media Engagement`):**
  - Recommended clean asset: `PHOTO-PRESS` (unbranded stage microphone). Client-document `IMG-05` (`media-press-coverage`) remains archived with explicit third-party TV channel branding caution.

## 2. Pending Portfolio Route (`/work` & `/work/:slug`)

Categorized archive buckets indexed inside `public/assets/client-media/work/`:
- `corporate-events/` -> `IMG-01`, `VID-03`, `VID-04`, `VID-05` (ambient stock fallback only)
- `exhibitions/` -> Awaits real fabricated client booth photography (`IMG-02` permanently excluded)
- `brand-activations/` -> `VID-07`, `VID-04` + `PHOTO-NETWORKING`
- `weddings/` -> `IMG-03`, `VID-12`, `VID-13`, `VID-14`
- `concerts-festivals/` -> `VID-01`, `VID-02`, `VID-08`, `VID-09`, `VID-11`
- `behind-the-scenes/` -> Empty pending real client crew/setup photography (**strictly prohibited from using fake client claims**).
