# Sports & Entertainment Reference & Design-Lock Analysis

**Primary Reference:** `https://two26.studio/` (`/`, `/about`, `/work`, `/work/heygluco`, `/work/tanti-maria`, `/work/bagel-bar`)
**Design System:** Two26-inspired editorial design lock (`docs/GLOBAL-DESIGN-LOCK.md`)
**Target Route:** `/services/sports-entertainment` (`SRV-06`)

## 1. Visual Architecture Alignment
- **Editorial Typography:** Oversized condensed uppercase Barlow Condensed `H1` (`BUILT FOR THE` / `BIG MOMENT.`) offset with asymmetrical second-line right alignment (`.sdetail-hero-line-end`), paired with crisp DM Sans editorial paragraphs and muted metadata captions.
- **Color Palette Fidelity:** Warm cream primary background (`#FDF8F5`), cream secondary bands (`#F3E6DE`), blush gallery contrast band (`#F9E2E1`), brand burnt orange accents (`#FF5400`), and deep ink typography (`#000000`) — introducing zero sports-template neons or heavy dark grids.
- **Floating Pill Labels:** Decoupled outer positioning anchors (`.sdetail-hero-pill-anchor-a/b/c`) house rotated pill tags (`Sports`, `Concerts`, `Entertainment`) so GSAP scale entrances run independently of viewport coordinates without overflow or Header collision.
- **Shared Section Rhythm:** All nine canonical sections reuse `ServiceDetailLayout` (`ServiceDetailHero`, `ServiceDetailIntroduction`, `ServiceCategorySection`, `ServiceAtmosphereGallery`, `ServiceCapabilitiesSection`, `ServiceProcessSection`, `ServiceDetailContact`, `RelatedServices`, shared `Footer`).

## 2. Prior Development Audit (`Section 3` Verification)
- Verified prior implementation status in workspace prior to Phase 24 upgrade:
  - Homepage (`/`), About (`/about`), Services Overview (`/services`), `SRV-01`, `SRV-02`, `SRV-03`, `SRV-04`, and `SRV-05` (`weddings-social-celebrations` refined cleanly in Phase 23 with `weddingsMotion.ts` & `weddings.css`) are active.
  - Baseline route stubs (`content.ts` + page entry) had also been added earlier under `service-media-and-content` for `SRV-06`, `SRV-07`, and `SRV-08`.
  - Phase 24 replaced the minimal `SRV-06` baseline (`content.ts`, 4x duplicate `PHOTO-STAGE-RIG` thumbs, concert-only `IMG-04`/`VID-10` signage gallery, `SRV-01`/`SRV-07`-only related links) with dedicated `sportsContent.ts`, `sportsMotion.ts` (`sports-detail`), `sports.css`, 7 newly researched clean Pexels sports/concert photographs, 2 Mixkit Commercial Free videos (`VID-18` sports aerial + `VID-19` electronic festival stage), exact Phase 24 SEO metadata, and updated `SRV-06` Services Overview pairing. `SRV-07` and `SRV-08` remain untouched per Phase 24 restrictions.
