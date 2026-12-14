# 03 — Services Overview Page Architecture

## 1. File Tree (`src/pages/services/`)
```text
src/pages/services/
├── ServicesPage.tsx                          # Lazy route `Component`, scoped navigator container, IntersectionObserver tracking
├── servicesPage.css                          # Responsive editorial styles, breakpoints (1024/991/767/479/landscape/reduced-motion)
├── animations/
│   └── servicesPageMotion.ts                 # GSAP SplitText, DrawSVG, matchMedia scroll motion + clean revert
├── components/
│   ├── ServiceFeature.tsx                    # Editorial section article per SRV-01..SRV-08 + Contact CTA + planned route note
│   ├── ServiceMedia.tsx                      # Poster-first media + lazy video + single-active-clip coordinator + disclosures
│   ├── ServiceScopeList.tsx                  # Readable pill scope list (>= 0.875rem across 320px+)
│   └── ServicesHeroArt.tsx                   # Original orbital vector hero diagram + SRV-02 Exhibition Pavilion diagram
├── data/
│   └── servicesPageContent.ts                # Typed page data keyed directly to canonical SERVICE_CATEGORIES (`SRV-01`..`SRV-08`)
└── sections/
    ├── ServicesHeroSection.tsx
    ├── ServicesIntroSection.tsx
    ├── ServicesNavigator.tsx
    ├── ServicesShowcaseSection.tsx
    ├── IntegratedCapabilitiesSection.tsx
    ├── ServiceApproachSection.tsx
    └── ServicesContactSection.tsx
```

## 2. Shared Infrastructure Reuse & Lazy Loading
- Route registered in [src/app/router.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/app/router.tsx) as lazy child `{ path: 'services', lazy: () => import('@/pages/services/ServicesPage') }`.
- Reuses global `Header`, `Preloader`, `SmoothScrollProvider` (single Lenis instance), `InteractionProvider`, `ContactModal`, `MagneticCTA`, `ServiceIllustration`, and `Footer`. Zero duplicate providers or Lenis instances exist.
