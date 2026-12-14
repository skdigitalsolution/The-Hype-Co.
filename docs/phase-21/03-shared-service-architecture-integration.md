# Phase 21 — Shared Service Architecture Integration

## 1. Minimal Shared Extensions
Phase 21 reused the Phase 19/20 service-detail architecture cleanly without breaking `/services/events-live-experiences` (`SRV-01`) or `/services/exhibitions-trade-shows-conferences` (`SRV-02`):
- `src/config/routes.ts`: Added `'experiential-marketing-brand-activations'` to `IMPLEMENTED_SERVICE_SLUGS`.
- `src/config/seo.ts`: Added route metadata for `/services/experiential-marketing-brand-activations` and canonical eligibility condition.
- `src/pages/service-detail/types/serviceDetail.types.ts`: Extended `ServiceDetailProcessConfig['variant']` to `'horizon' | 'architectural' | 'ribbon'`.
- `src/pages/service-detail/components/ServiceProcessSection.tsx`: Added `'ribbon'` SVG track (`M40 62 C180 18, 280 92, 430 48 C580 8, 690 92, 850 50 C980 18, 1080 76, 1160 44`).

## 2. Dedicated Route Modules (`src/pages/service-detail/experiential-marketing-brand-activations/`)
- `ExperientialMarketingPage.tsx` (lazy `Component` wired in `src/app/router.tsx`)
- `experientialContent.ts`
- `experientialMotion.ts`
- `ActivationHeroArt.tsx`
- `ActivationJourney.tsx`
- `ActivationCapabilityArt.tsx`
- `experiential.css`
