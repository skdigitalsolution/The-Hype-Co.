# 07 — Service Media, Illustration Map & Publication Register

## 1. Services Page Visual Asset Matrix

| Service ID | Selected Asset ID | Production Asset Paths (`public/assets/...`) | Type & Aspect | Other Pages Using Asset | Licence Proof (Phase 02/03) | Signage Flag / Client Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `SRV-01` | `IMG-01` + `VID-05` + `events` SVG | `images/events/corporate-event-auditorium-*.webp`, `videos/events/concert-audience-720p.mp4` (`posters/concert-audience-poster.webp`) | Photo `3:2` + Video `16:9` | Homepage Showcase / About Gallery | Verified Pexels + Mixkit Free (`02-license-verification-log.md`) | Unflagged; illustrative stock |
| `SRV-02` | `ServicesExhibitionDiagram` + `exhibitions` SVG | Original inline SVG (`ServicesHeroArt.tsx`) | Vector `4:3` | Services only | Original client UI art | Unflagged; avoids `IMG-02` street-kiosk mismatch |
| `SRV-03` | `IMG-02` + `activations` SVG | `images/exhibitions/indian-event-booth-*.webp` | Photo `3:4` | Homepage Showcase | Verified Pexels | **Flagged (`hasThirdPartySignage: true`):** public kiosk branding; approval pending |
| `SRV-04` | `VID-03` (`IMG-01` poster fallback) + `mice` SVG | `videos/events/gala-party-720p.mp4`, `posters/gala-party-poster.webp` | Video `16:9` | Homepage Showcase | Verified Mixkit Free | Unflagged; illustrative stock |
| `SRV-05` | `IMG-03` + `VID-12` + `weddings` SVG | `images/weddings/indian-wedding-stage-*.webp`, `videos/weddings/indian-wedding-gold-1080p.mp4` | Photo `3:2` + Video `16:9` | Homepage Showcase / About Gallery | Verified Pexels + Pixabay | Unflagged; illustrative stock |
| `SRV-06` | `VID-08` + `sports` SVG | `videos/festivals/festival-audience-720p.mp4`, `posters/festival-audience-poster.webp` | Video `16:9` | None | Verified Mixkit Free | Unflagged (clean replacement avoiding stadium sponsors in `IMG-04`) |
| `SRV-07` | `VID-07` + `digital` SVG | `videos/festivals/dj-led-stage-720p.mp4`, `posters/dj-led-stage-poster.webp` | Video `16:9` | Homepage Showcase / About Gallery | Verified Mixkit Free | Unflagged; illustrative stock |
| `SRV-08` | `IMG-05` + `pr` SVG | `images/pr-media/media-press-coverage-*.webp` | Photo `3:2` | Homepage Showcase | Verified Pexels | **Flagged (`hasThirdPartySignage: true`):** visible press mic logos; approval pending |

## 2. Lazy Loading & Single-Video Coordination
- `initialMountedVideosAtFold: 0`: Zero `<video>` elements mount or request MP4 files during `/services` startup (`phase18-qa-report.json`).
- `maxConcurrentPlayingObserved: 1`: Shared `activeVideoId` state in `ServicesShowcaseSection` plus `IntersectionObserver`, `useDocumentVisible`, overlay gating, and `prefers-reduced-motion` ensures at most **one** video plays cleanly at any instant.
