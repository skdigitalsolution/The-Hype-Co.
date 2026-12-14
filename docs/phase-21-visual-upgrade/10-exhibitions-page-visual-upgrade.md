# Phase 21.1 — Exhibitions, Trade Shows & Conferences (`SRV-02`) Visual Upgrade Documentation

## 1. Visual Audit & Upgrade Summary

`/services/exhibitions-trade-shows-conferences` (`SRV-02`) is **The Hype Co.**'s architectural craft showcase (`BUILT TO STAND OUT.`, interactive `FROM PLAN TO PAVILION.` 6-stage build sequence, `Built for show-floor visibility`, and related services). Phase 21.1 transforms all three major architectural illustrations on the page from flat vector strokes into cohesive camera-locked 3D studio renders (`3D-EXHIB-HERO`, `3D-EXHIB-STAGE-01..05`, `3D-EXHIB-EXPLODED`) while preserving every interactive callout pin, DrawSVG ray, and build stage control.

**Modified Files:** `src/pages/service-detail/exhibitions-trade-shows-conferences/ExhibitionHeroArt.tsx`, `ExhibitionAssemblyArt.tsx`, `ExhibitionDisplayArt.tsx`, `exhibitions.css`.

---

## 2. Section-by-Section Upgrades

### A. Hero Architectural Blueprint (`ExhibitionHeroArt.tsx`)
- **Before:** Flat line art isometric pavilion (`width="100%" viewBox`) inside architectural blueprint corner frame.
- **After:** High-resolution `3D-EXHIB-HERO` (`exhibitions-pavilion-hero-3d`) 3/4 isometric studio model featuring pale oak raised deck, blush vertical acoustic slats, cream modular display wall with recessed warm backlit niche, asymmetrical reception counter, and matte black fascia perimeter truss (`1280×720` WebP).
- **Interactive Annotations Preserved:** `.exhib-hero-draw` corner framing marks + 4 clickable/hoverable architectural leader-line callout pins (`01 Overhead Fascia & Light Cove`, `02 Fluted Acoustic & Display Walls`, `03 Branded Front Reception Counter`, `04 Raised Oak Exhibition Floor`) plus crisp HTML legend cards cleanly synced to pin hover/focus states.

### B. Interactive 6-Stage Pavilion Build Sequence (`ExhibitionAssemblyArt.tsx`)
- **Before:** Six progressive wireframe line diagrams toggling visibility inside a single SVG viewport.
- **After:** Crossfading progressive photorealistic 3D stage plates in **camera-locked 3/4 isometric alignment**:
  1. `01 Floor Platform`: `3D-EXHIB-STAGE-01` (bare raised pale oak exhibition platform on `#FDF8F5`).
  2. `02 Structural Frame`: `3D-EXHIB-STAGE-01` base layered seamlessly with an exact-aligned `.exhib-stage2-overlay` structural steel portal frame & perimeter vermilion beam wireframe (honestly documented interim layer while upstream quota-blocked standalone `exhibitions_stage_02` render awaits completion).
  3. `03 Display Walls & Acoustic Slats`: `3D-EXHIB-STAGE-03` adding blush vertical acoustic paneling and cream structural backdrop.
  4. `04 Reception Counter`: `3D-EXHIB-STAGE-04` adding sculptural cream + `#FF5400` corner concierge podium.
  5. `05 Branded Surfaces & Backlit Niche`: `3D-EXHIB-STAGE-05` adding concealed wall joinery and warm backlit recessed showcase alcove.
  6. `06 Complete Pavilion`: `3D-EXHIB-HERO` full overhead truss canopy, rim accent strip, and handover lighting readiness.
- **Interactive Pip Track:** Retained `.exhib-stage-layer-track` (`data-exhib-layer="1..6"`, `.exhib-layer-pip.is-visible`), aria-live stage pill (`Stage 02 of 06`), tablist buttons, and scroll/keyboard synchronization.

### C. Exploded Architectural Capabilities (`ExhibitionDisplayArt.tsx`)
- **Before:** Flat exploded stack rectangle diagram.
- **After:** **`3D-EXHIB-EXPLODED` (`exhibitions-exploded-3d`)** architectural exploded axonometric 3D cutaway (`864×1152` portrait WebP) separating canopy truss, backlit feature wall, acoustic baffle layer, reception podium, and raised floor slab, overlaid with animated `.sdetail-cap-ray` DrawSVG light paths.
