# Phase 22 — Contact Preselection (`SRV-04`) & Cross-Route Integration

## 1. Service-Specific Contact Activation (`ServiceDetailContact`)
- Heading: **`LET'S PLAN YOUR NEXT MOVE.`**
- Primary MagneticCTA (`"Plan Your Corporate Experience"`) invokes `triggerContactAction(event, { serviceId: 'SRV-04' })`.
- Reuses global `#global-contact` `<ContactModal>` with existing enquiry draft protection (`Keep current` / `Switch service` prompt if switching mid-draft), Esc dismissal, focus restoration, and `'contact-modal'` Lenis scroll-lock ownership. No standalone contact/quote route or fake submission endpoint was introduced.

---

## 2. Related Service Cards & Services Overview Sync
- **`RelatedServices` on `SRV-04`:** Links directly to all three previously built service detail routes (`SRV-01` Events & Live Experiences, `SRV-02` Exhibitions, Trade Shows & Conferences, `SRV-03` Experiential Marketing & Brand Activations) plus `"Back to All Services"` (`/services`).
- **Automated Cross-Activation via `IMPLEMENTED_SERVICE_SLUGS`:**
  - `/services#service-srv-04` automatically exposes `"Explore service ↗"` pointing to `/services/mice-corporate-travel`.
  - `/services/exhibitions-trade-shows-conferences` (`SRV-02`) related-services card for `SRV-04` automatically upgrades from `"View in Overview →"` to live detail-page navigation (`/services/mice-corporate-travel`).
  - `SRV-05` through `SRV-08` remain unbuilt inside `IMPLEMENTED_SERVICE_SLUGS` with honest overview fallback behavior intact.
