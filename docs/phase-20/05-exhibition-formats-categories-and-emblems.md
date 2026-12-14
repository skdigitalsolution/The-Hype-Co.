# Phase 20 — Exhibition Formats & Category Emblems

## 1. Six Accordion Exhibition Formats (`STRUCTURES WE DELIVER.`)
Implemented inside shared `ServiceCategorySection` with accessible `aria-expanded` / `hidden` panels and custom inline format emblems rendered via `ExhibitionCategoryEmblem`:
1. `01` **Custom Exhibition Stalls** — Corner & island bays, custom feature walls, product plinths, private lounge corners.
2. `02` **Modular Exhibition Systems** — Scalable hall booths, swap-ready graphic frames, compact storage kits, multi-show rollouts.
3. `03` **Pavilions & Reception Counters** — Sector pavilions, front reception desks, brochure & scan stations, information kiosks.
4. `04` **Trade Fair & Conference Coordination** — B2B expo booths, conference breakout zones, sponsor exhibition bays, delegate wayfinding.
5. `05` **Display, Backlit & Signage Systems** — Backlit brand panels, overhead fascia branding, directional totems, product spec graphics.
6. `06` **Venue Setup & On-Site Logistics** — Hall load-in supervision, electrical & light placement, show-day touchups, clean dismantling.

## 2. Visual & Accessibility Verification
- Confirmed 6 distinct accordion items (`rowCount: 6`) and interactive state transition (`row2Expanded: "true"`, `row2PanelHidden: false` for `#category-panel-modular-exhibition-systems`).
- Confirmed all `ExhibitionCategoryEmblem` inline SVGs include `aria-hidden="true"`, paired alongside explicit text titles in `<button>` triggers.
- Section capture: `docs/phase-20/verification/sections/exhibitions_categories.png`.
