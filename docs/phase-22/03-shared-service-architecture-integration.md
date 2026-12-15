# Phase 22 — Shared Service Architecture & Cross-Route Integration

## 1. Extended Shared Modules

To avoid creating a separate page template while cleanly supporting **SRV-04**, four targeted, backward-compatible extensions were added to shared infrastructure:

| File | Extension Made | Impact on `SRV-01..03` |
| :--- | :--- | :--- |
| `src/config/routes.ts` | Added `'mice-corporate-travel'` to `IMPLEMENTED_SERVICE_SLUGS`. | Activates `/services` (`#service-srv-04`) `Explore service` link and `SRV-02` related link to `/services/mice-corporate-travel`. `SRV-05..08` remain unbuilt. |
| `src/app/router.tsx` | Added lazy route `services/mice-corporate-travel` (`MiceCorporateTravelPage.tsx`). | Preserves lazy route splitting and single `RootLayout` mount. |
| `src/config/seo.ts` | Added `/services/mice-corporate-travel` title/description + enforced `noindex, nofollow`. | Preserves pre-release indexing block across all routes. |
| `src/pages/service-detail/components/ServiceDetailHero.tsx` & `serviceDetail.css` | Added outer `.sdetail-hero-pill-anchor` (`display: contents` default) and supported 4th pill slot (`d`). | Zero visual change on `SRV-01..03`; isolates positioning vs rotation on MICE's 4 hero labels. |
| `src/pages/service-detail/types/serviceDetail.types.ts` & `ServiceDetailIntroduction.tsx` | Added optional `intro.media?: { upgradedPhotoId; caption }`. | Optional editorial photo support used only when configured (`SRV-04`). |

---

## 2. MICE Module Tree (`src/pages/service-detail/mice-corporate-travel/`)
- `MiceCorporateTravelPage.tsx` — Lazy route entry, manual/scroll stage sync hookup, wraps `ServiceDetailLayout`.
- `miceContent.ts` — Grounded configuration object matching `ServiceDetailPageConfig`.
- `miceMotion.ts` — Unique `mice-detail` DrawSVG & discrete 5-stage `ScrollTrigger` logic.
- `MiceHeroArt.tsx` — `3D-MICE-HERO` studio render layered with `.mice-hero-draw` framing paths and 4-point legend.
- `MiceJourney.tsx` — Interactive 5-stage corporate journey (`The Brief` → `Completion`) with crossfading photographs and connected 5-node SVG route.
- `MiceCapabilityArt.tsx` — `3D-MICE-CAPS` architectural amphitheater stack (`3:4`) and `MiceFormatThumb` photographic thumbnails for `M-I-C-E`.
- `mice.css` — Scoped layout, 4-pill desktop/mobile positioning, and journey viewport styling.
