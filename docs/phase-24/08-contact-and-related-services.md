# Contact Integration & Related Services (`SRV-06`)

## 1. Section 07 — Sports & Entertainment Enquiry (`LET'S MAKE SOME NOISE.`)
- Renders via `ServiceDetailContact` using `MagneticCTA` (`Plan Your Live Experience`), linked to `#global-contact`.
- Activating the CTA calls `triggerContactAction(event, { serviceId: 'SRV-06' })` inside `InteractionProvider`:
  - Opens global `ContactModal` with `"06. Sports & Entertainment"` preselected cleanly.
  - Preserves existing unsent form drafts (offering Keep vs Switch behavior).
  - Supports Escape dismissal, focus restoration directly back to the triggering CTA button, and clean `LockScroll` lifecycle release.

## 2. Section 08 — Complementary Services
Implemented via `RelatedServices` with 16:9 photographic thumbnails:
- **`SRV-01` (`Events & Live Experiences`):** `PHOTO-CONF-HALL` -> direct route link to `/services/events-live-experiences`.
- **`SRV-03` (`Experiential Marketing & Brand Activations`):** `PHOTO-NETWORKING` -> direct route link to `/services/experiential-marketing-brand-activations`.
- **`SRV-07` (`Digital & Integrated Communication`):** `PHOTO-PARTICIPATION` -> respects `IMPLEMENTED_SERVICE_SLUGS` dynamically and supports direct `ContactModal` enquiry (`serviceId: 'SRV-07'`).
