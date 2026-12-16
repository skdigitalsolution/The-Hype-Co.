# Media Optimization & Cold Performance Verification (`SRV-06`)

## 1. Optimized Production Media Footprint (`public/assets/sports-entertainment/`)
- **7 Newly Downloaded Pexels Photographs -> `28` WebP files (`480w`, `768w`, `1280w`, `1920w`, quality `80`):**
  - `PHOTO-SPORTS-STADIUM` (`pexels-photo-40317576`): `51–440 KB` per variant
  - `PHOTO-CONCERT-ARENA` (`pexels-photo-17718209`): `28–423 KB` per variant
  - `PHOTO-FESTIVAL-DUSK` (`pexels-photo-15203359`): `13–202 KB` per variant
  - `PHOTO-STAGE-PREP` (`pexels-photo-29858811`): `16–139 KB` per variant
  - `PHOTO-SOUND-CONSOLE` (`pexels-photo-4889280`): `26–983 KB` per variant
  - `PHOTO-STAGE-SPOTS` (`pexels-photo-5389619`): `4–33 KB` per variant
  - `PHOTO-NIGHT-CROWD` (`pexels-photo-26447525`): `35–267 KB` per variant
- **2 Newly Acquired Mixkit Commercial Free Videos (stripped `-an`, H.264 `yuv420p`, `movflags +faststart`):**
  - `VID-18` (`sports-stadium-aerial-720p.mp4`): `1.99 MB`, `1280×720`, `7.57s`, muted + WebP poster (`140.8 KB`)
  - `VID-19` (`electronic-festival-stage-720p.mp4`): `4.27 MB`, `1280×720`, `10.0s`, muted + WebP poster (`59.2 KB`)
- **Production Bundle Chunks (`vite v8.4.2`):**
  - `SportsEntertainmentPage.js`: `13.35 kB` (`5.41 kB` gzip)
  - `SportsEntertainmentPage.css`: `2.33 kB` (`0.60 kB` gzip)

## 2. Cold Uncached Performance (`5` Desktop + `5` Mobile Runs on `/services/sports-entertainment`)
Recorded directly in `docs/phase-24/verification/performance/sports-performance-5x5.json` (`cacheDisabled: true`):
- **Desktop (`1440×900`, Runs 1–5):**
  - `FCP`: `96–168ms`
  - `LCP`: `240–340ms` (`LCP element: IMG` WebP hero poster)
  - `CLS`: `0` (all 5 runs)
  - `Long-task overrun`: `15–59ms`
  - `Initial requests / transferred`: `25` requests / `3,979–4,875 KB`
- **Mobile (`390×844`, Runs 1–5):**
  - `FCP`: `96–108ms`
  - `LCP`: `212–224ms` (`LCP element: IMG` WebP hero poster)
  - `CLS`: `0.000217` (all 5 runs)
  - `Long-task overrun`: `12–35ms`
  - `Initial requests / transferred`: `25` requests / `3,954–4,658 KB`
- **Concurrent Video Discipline:** `ServiceDetailLayout` claims a single active `videoId` across `ServiceDetailHero` + `ServiceAtmosphereGallery` at any time (`max concurrent playing = 1`).
