# 04 — Events Hero & Editorial Introduction

## 1. Events Hero (`ServiceDetailHero.tsx`)
- **Top Bar:** `< Back to All Services` cream pill link + `(SERVICE 01 — EVENTS & LIVE EXPERIENCES)` eyebrow.
- **Display Headline (`<h1>`):** Staggered `MADE TO BE` / `EXPERIENCED.` (`Barlow Condensed 800`, `#E04A00` large display scale) flanked by tilted `#000` pill tags (`Corporate & Public Events`, `Concept to Ground`), explicit canonical `Events & Live Experiences` sub-heading, and AA-compliant `#c03f00` summary prose.
- **Cinema Stage (`16:9`):** Renders `concert-audience-poster.webp` immediately (`fetchPriority="high"`, `loading="eager"`) followed by `VID-05` (`concert-audience-720p.mp4`) muted inline playback coordinated with overlay/tab visibility and an accessible `Pause video` / `Play video` button (`min-height: 44px`).

## 2. Introduction (`ServiceDetailIntroduction.tsx`)
- Uses Two26's asymmetric sidebar/manifesto rhythm (`MORE THAN JUST AN EVENT.`) detailing how corporate, brand, and institutional occasions align around creative planning, production, and on-ground coordination, with `position: sticky` cleanly scoped (`>991px` and viewport height `>520px`).
