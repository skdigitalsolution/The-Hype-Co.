# 05 — Services Navigator & Route Integration

## 1. Scoped Sticky Navigator (`ServicesNavigator.tsx`)
- Wraps together with `ServicesShowcaseSection` inside `.services-directory-band` in [ServicesPage.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/services/ServicesPage.tsx) so the sticky pill bar travels strictly across `SRV-01`..`SRV-08` and unsticks before `IntegratedCapabilitiesSection`.
- Disables `sticky` cleanly on short landscape screens (`@media (max-height: 520px)`).
- Clicking pill `01..08` computes exact fixed `.hype-header` + `.services-navigator` height and calls `useSmoothScroll().scrollTo(targetY)` (or instant native `window.scrollTo` when `prefers-reduced-motion` is enabled). Verified in `phase18-qa-report.json`: all 8 headings land between `306px` and `379px` comfortably below the `145px` sticky boundary.
- Active state updates via `IntersectionObserver` (zero per-frame React state churn).

## 2. Future Individual Service Detail Route Strategy (Phases 19–26)
- Each `ServiceFeature` retains canonical `service.category.route` (`/services/<slug>`) on `data-service-route` and surfaces a plain upcoming status label (`Dedicated guide planned (/services/<slug>)`).
- Primary action on every service is a functional `Enquire about <Short Title>` CTA connected to shared `ContactModal` with service preselection, avoiding dead-end clicks into unbuilt placeholder walls while keeping `NotFoundFallback` (`Scheduled Future Page | The Hype Co.`, `noindex, nofollow`) intact for direct URL visits ([service_detail_placeholder.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-18/verification/seo/service_detail_placeholder.png)).
