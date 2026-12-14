# Phase 20 — Contact Preselection & Cross-Route Links

## 1. Registry Activation (`src/config/routes.ts`)
Adding `'exhibitions-trade-shows-conferences'` to `IMPLEMENTED_SERVICE_SLUGS` automatically synchronized live routing across all navigation surfaces:
- `/services`: Both `SRV-01` (`/services/events-live-experiences`) and `SRV-02` (`/services/exhibitions-trade-shows-conferences`) render live `Explore Service` links; `SRV-03`–`SRV-08` remain `0` Explore links.
- `/services/events-live-experiences`: Its Related `SRV-02` card automatically switched from overview fallback to a direct `Explore service ↗` link to `/services/exhibitions-trade-shows-conferences`.
- `/services/exhibitions-trade-shows-conferences`: Related `SRV-01` renders a live `Explore service ↗` link, while unbuilt `SRV-03` (`Experiential Marketing & Brand Activations`) and `SRV-04` (`MICE & Corporate Travel`) render `View in Overview →` + `Enquire` controls.

## 2. Contact Preselection & Draft Conflict Preservation Verified
Measured directly via automated Chromium QA (`phase20-qa-report.json`):
1. Clicking `Discuss Your Exhibition` opened `#global-contact` preselected to `SRV-02`.
2. Entering name `"Anya Nair"`, closing the dialog, and clicking `Enquire` on Related `SRV-03` preserved `"Anya Nair"` and kept `SRV-02` intact until confirmed via the conflict banner (`"Preserve your current service choice or switch to Experiential Marketing & Brand Activations?"`).
3. Clicking the switch button cleanly updated `#contact-service` to `SRV-03`.
4. Pressing `Escape` cleanly dismissed the drawer/modal state and removed `hype-scroll-locked` (`afterEscLock: false`).
