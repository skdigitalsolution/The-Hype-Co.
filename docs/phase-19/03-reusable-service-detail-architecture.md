# 03 — Reusable Service Detail Architecture (`src/pages/service-detail/`)

Phase 19 establishes a composable service-detail system designed to serve `SRV-01` immediately and future `SRV-02`..`SRV-08` pages (`Phases 20–26`) without rigid monolithic templates:

```text
src/pages/service-detail/
├── types/
│   └── serviceDetail.types.ts                # Typed config interface keyed by canonical ServiceId & ServiceSlug
├── animations/
│   └── serviceDetailMotion.ts                # Route-namespaced SplitText, DrawSVG & perspective ScrollTrigger engine
├── components/
│   ├── ServiceDetailLayout.tsx               # Page composer + activeVideoSlot concurrency coordinator + shared Footer
│   ├── ServiceDetailHero.tsx                 # Asymmetric hero + Back pill + cinema 16:9 poster/lazy video frame
│   ├── ServiceDetailIntroduction.tsx         # 2-column sticky metadata sidebar + manifesto prose + scope pills
│   ├── ServiceCategorySection.tsx            # Keyboard-accessible expandable format rows
│   ├── ServiceAtmosphereGallery.tsx          # Multi-aspect grid + lazy gallery video slot
│   ├── ServiceCapabilitiesSection.tsx        # 2-zone capabilities layout + optional bespoke SVG illustration slot
│   ├── ServiceProcessSection.tsx             # DrawSVG horizon arc + 5 milestone step cards
│   ├── ServiceDetailContact.tsx              # Service-ID preselecting MagneticCTA band
│   └── RelatedServices.tsx                   # IMPLEMENTED_SERVICE_SLUGS-aware cross-navigation + Back pill
├── serviceDetail.css                         # Shared responsive detail tokens & breakpoints
└── events-live-experiences/
    ├── EventsLiveExperiencesPage.tsx         # Lazy route `Component` export for `/services/events-live-experiences`
    ├── eventsLiveContent.ts                  # Pure data module for SRV-01
    └── EventsProductionArt.tsx               # Bespoke SVG rigging diagram for SRV-01 Capabilities
```

**Dynamic Progress Registry (`src/config/routes.ts`):** `IMPLEMENTED_SERVICE_SLUGS` declares `['events-live-experiences']`. Future detail phases append their slug to automatically activate direct `/services/:slug` links across both Services Overview (`ServiceFeature.tsx`) and `RelatedServices.tsx`.
