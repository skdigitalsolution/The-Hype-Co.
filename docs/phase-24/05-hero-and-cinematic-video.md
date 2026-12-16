# Hero & Cinematic Video Architecture (`SRV-06`)

**Component:** `src/pages/service-detail/components/ServiceDetailHero.tsx` + `sports.css`

- **Eyebrow:** `(06 — SPORTS & ENTERTAINMENT)` paired with accessible canonical subtitle `Sports & Entertainment`.
- **Headline:** Two-line condensed uppercase display `BUILT FOR THE` / `BIG MOMENT.` animated on entry via GSAP `SplitText` line masking (`yPercent: 108`, `back.out(1.25)`).
- **Floating Labels:** Three pill tags (`Sports`, `Concerts`, `Entertainment`) anchored independently on desktop via `.sdetail-hero-pill-anchor-a/b/c` (`top: 12% right: 6%`, `bottom: -0.35rem left: 7%`, `top: 60% left: 34%`) and stacked cleanly inline below `768px`.
- **Cinematic Video Frame:** `16:9` container rendering **`VID-19`** (`electronic-festival-stage-720p.mp4`, `10.0s`, muted H.264 fast-start) with matching WebP poster (`electronic-festival-stage-poster.webp`), IntersectionObserver pause/resume, tab visibility pause, overlay lock pause, `Play video`/`Pause video` toggle button (`min-height: 44px`), and reduced-motion poster fallback.
- **Services Overview Sync:** `src/pages/services/data/servicesPageContent.ts` pairs **`PHOTO-SPORTS-STADIUM`** + **`VID-08`** (`festival-audience-720p.mp4`) cleanly on the `/services` `SRV-06` row (`#service-srv-06`).
