# Service Categories & Asymmetric Media Showcase (`SRV-06`)

## 1. Section 02 — Editorial Introduction (`FEEL THE ENERGY.`)
- Sticky left metadata column (`Sports, Concerts & Cultural Programmes`) paired with scrub-animated editorial copy (`SplitText`/scrub opacity/color transition) and **`PHOTO-SPORTS-STADIUM`** (`sports-stadium-crowd-*w.webp`), ensuring balanced sports prominence alongside entertainment.

## 2. Section 03 — Six Service Formats (`EXPERIENCES THAT MOVE PEOPLE.`)
Rendered inside `ServiceCategorySection` with `aria-expanded`/`aria-controls` keyboard-accessible panels and **6 unique domain thumbnails** (`renderSportsCategoryThumb`):
1. `01 Sports Events` -> `PHOTO-SPORTS-STADIUM`
2. `02 Live Concerts` -> `PHOTO-CONCERT-ARENA`
3. `03 Entertainment Events` -> `PHOTO-NIGHT-CROWD`
4. `04 Cultural Programmes` -> `VID-01` poster (`Dandiya Nights`, honoring cultural subject accuracy)
5. `05 Festivals` -> `PHOTO-FESTIVAL-DUSK`
6. `06 Stage & Event Production` -> `PHOTO-SOUND-CONSOLE`

## 3. Section 04 — Asymmetric Experience Showcase (`LIVE. LOUD. UNFORGETTABLE.`)
Six balanced tiles across four full 12-column grid rows (`wide` `12` -> `tall` `5` + `feature` `7` -> `tall` `5` + `feature` `7` -> `supporting` `12`):
- **Stadium Aerial (`wide` 16:9 video):** `VID-18` (`sports-stadium-aerial-720p.mp4` + poster)
- **Live Confetti Crowd (`tall` 4:5 portrait video):** `VID-11` (`concert-confetti-720p.mp4` + poster)
- **Arena Concert Glow (`feature` 16:10 photo):** `PHOTO-CONCERT-ARENA`
- **Audio Mixing Console (`tall` 4:5 portrait photo):** `PHOTO-SOUND-CONSOLE`
- **Evening Festival Audience (`feature` 16:10 video):** `VID-08` (`festival-audience-720p.mp4` + poster)
- **Dusk Festival Horizon (`supporting` 21:9 banner):** `PHOTO-FESTIVAL-DUSK`

Single-active-video coordination across `Hero` + `Gallery` prevents multiple concurrent video streams from decoding simultaneously.
