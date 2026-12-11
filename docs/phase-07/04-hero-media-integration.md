# Hero media integration

[HeroMedia](../../src/pages/home/HeroMedia.tsx) uses the Phase 03 asset registry. Desktop and tablet use `hero-desktop-720p.mp4` with `hero-desktop-poster.webp`. Mobile uses `hero-mobile-720p.mp4` with `hero-mobile-poster.webp`. The initial viewport chooses the source once per mount. Resize changes the frame geometry and keeps playback on the selected file.

The verified WebP is painted first. Once ready, the video requests muted inline looping autoplay. A playback button gives users control and can start playback after an autoplay denial. Reduced motion and file errors leave the poster in the same aspect-ratio slot. The decorative media is hidden from the accessibility tree. Both videos are stock atmospherics and require final publishing review. [Media plan](../phase-03/04-hero-video-strategy.md) · [Manifest](../phase-03/production-asset-manifest.json)
