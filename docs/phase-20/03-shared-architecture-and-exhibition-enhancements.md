# Phase 20 — Shared Architecture & Exhibition Extensions

## 1. Backward-Compatible Shared Extensions (`src/pages/service-detail/`)
Rather than duplicating layout scaffolding or introducing competing smooth-scroll/dialog providers, Phase 20 extended shared primitives cleanly with optional props:
- `src/pages/service-detail/types/serviceDetail.types.ts`:
  - Made `ServiceDetailHeroConfig['media']` optional; added `illustrationDisclosure?: string`.
  - Made `ServiceDetailPageConfig['gallery']` optional (`gallery?: ServiceDetailGalleryConfig`).
  - Added `variant?: 'horizon' | 'architectural'` on `ServiceDetailProcessConfig`.
- `src/pages/service-detail/components/ServiceDetailHero.tsx`:
  - Added optional `heroIllustration?: ReactNode` rendering `.sdetail-hero-diagram-frame` plus `.sdetail-caption` without mounting any `<video>`.
  - Added third-pill class resolution (`sdetail-hero-pill-a`, `sdetail-hero-pill-b`, `sdetail-hero-pill-c`).
- `src/pages/service-detail/components/ServiceCategorySection.tsx`:
  - Added optional `renderCategoryEmblem?: (categoryId: string) => ReactNode` inside `.sdetail-category-num-group`.
- `src/pages/service-detail/components/ServiceProcessSection.tsx`:
  - Added `process.variant === 'architectural'` stepped geometric polyline path (`M40 76 L260 76 L280 34 L580 34 L600 76 L880 76 L900 34 L1160 34`).
- `src/pages/service-detail/components/ServiceDetailLayout.tsx`:
  - Wired optional `heroIllustration`, `showcaseSlot`, and `renderCategoryEmblem` while preserving full `EventsLiveExperiencesPage` compatibility.
- `src/pages/service-detail/serviceDetail.css`:
  - Added styling hooks for `.sdetail-hero-diagram-frame`, `.sdetail-category-num-group`, and `.sdetail-category-emblem`.

## 2. Dedicated Route Bundle (`src/pages/service-detail/exhibitions-trade-shows-conferences/`)
- `ExhibitionsTradeShowsPage.tsx` (lazy route `Component`)
- `exhibitionsContent.ts` (`EXHIBITIONS_CONTENT`)
- `ExhibitionHeroArt.tsx`
- `ExhibitionAssemblyArt.tsx` (`ExhibitionArchitecturalShowcase`)
- `ExhibitionDisplayArt.tsx` (`ExhibitionDisplayArt` + `ExhibitionCategoryEmblem`)
- `exhibitionsMotion.ts` (`setupExhibitionsMotion`)
- `exhibitions.css`
