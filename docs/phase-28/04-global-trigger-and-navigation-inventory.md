# 04 — Global Trigger & Navigation Inventory

## 1. Main Navigation Compliance

Per `docs/GLOBAL-DESIGN-LOCK.md` and `src/config/navigation.ts`, main navigation stays locked to:
- `Home` (`/`)
- `About` (`/about`)
- `Services` (`/services`)
- `Work` (`/work`)
- `Let's Talk` CTA (opens `#global-contact` without adding top-level `/contact`, `/contact-us`, `/quote`, or `/get-a-quote` routes)

## 2. Audited & Wired `triggerContactAction` Entry Points

Every modal trigger across the application passes explicit typed `ContactActionOptions` (`mode`, `serviceId?`, `sourceRoute`, `sourceSection`):

| Entry Point Component | Location / Route | Default `mode` | `serviceId` | `sourceSection` |
| :--- | :--- | :--- | :--- | :--- |
| `DesktopNavigation.tsx` | Global Header (`>= 992px`) | `contact` | Unset | `header-desktop` |
| `MobileNavigation.tsx` | Global Mobile Drawer (`< 992px`) | `contact` | Unset | `header-mobile` |
| `Footer.tsx` (`Let's Talk` CTA + `Get a Quote` link) | Global Footer (all routes) | `contact` / `quote` | Unset | `footer-cta` / `footer-quote` |
| `FAQItem.tsx` | Home FAQ inline CTAs (`/`) | `contact` / `quote` | Per FAQ question | `home-faq` |
| `AboutPage.tsx` | About closing editorial CTA (`/about`) | `contact` | Unset | `about-closing` |
| `ServicesShowcaseSection.tsx` | Services Overview card action pills (`/services`) | `quote` | Card `service.id` | `services-overview-card` |
| `ServicesContactSection.tsx` (`Start a conversation` / `Request a quote`) | Services Overview closing CTA (`/services`) | `contact` / `quote` | Unset | `services-closing` |
| `ServiceDetailContact.tsx` (`Talk to us` / `Get a Quote`) | All 8 Service Detail pages (`SRV-01..SRV-08`) | `contact` / `quote` | Current `service.id` | `service-detail-closing` |
| `RelatedServices.tsx` | Service Detail related row (`/services/:slug`) | `quote` | Related `service.id` | `service-detail-related` |
| `WorkPage.tsx` | Work gallery closing CTA (`/work`) | `contact` | Unset | `work-closing` |
| `WorkLightbox.tsx` (`Enquire about this service ↗`) | Work media preview modal (`/work`) | `quote` | Active entry `serviceId` | `work-lightbox` |

## 3. Verified Live Routing Behaviour

In automated Chrome testing across all 8 individual service detail routes (`/services/events-live-experiences` through `/services/pr-media-engagement`) plus `/work` lightbox handoff:
- All 8 `.sdetail-contact-cta .sdetail-quote-pill` triggers opened `#global-contact` directly in `#tab-quote` with the matching service code (`SRV-01`..`SRV-08`) preselected (`all8Ok: true`).
- Clicking `"Enquire about this service ↗"` inside `#work-lightbox` cleanly closed the lightbox (`lightboxStillOpen: false`) before opening `#global-contact` (`contactOpen: true`) in `tab-quote` with `SRV-01` preselected.
