# Phase 20 — Architectural Illustrations & 6-Stage Assembly Showcase

## 1. Zero-Video Architectural Graphics Approach
Because no genuine Hype Co. exhibition photography or stock exhibition trade-show footage was approved for misrepresentation-free deployment, SRV-02 renders `0` `<video>` elements (`zeroVideosOnExhibitions: true`) and introduces bespoke lightweight architectural diagrams rendered purely via inline vector geometry.

## 2. Interactive 6-Stage Showcase (`ExhibitionArchitecturalShowcase` / `FROM PLAN TO PAVILION.`)
- **Stage Controls:** Accessible `[role="tablist"]` tabs `01 Floor Platform` through `06 Complete Pavilion` (`min-height: 52px`).
- **Default Paint & Reduced Motion State:** Starts on Stage `06` (`6` active `.exhib-layer.is-visible` layers) so both initial render and `prefers-reduced-motion` visitors see the completed architectural schematic immediately.
- **Layer Switching Verified:** Clicking `[data-exhib-stage-btn="2"]` updated `aria-selected="true"`, updated the live readout badge to `Stage 02 of 06` (`Primary Structural Frame`), and displayed only layers `["1", "2"]` at full opacity (`exhibitions_assembly_stage2.png`).
- **Explicit Disclosure:** Caption clearly communicates that the schematic is a conceptual architectural illustration, not an engineering blueprint or completed client exhibition.

## 3. Exploded Display Schematic (`ExhibitionDisplayArt`)
Positioned inside the dark technical capabilities section (`.sdetail-capabilities`), depicting stacked exploded layers (`Overhead Fascia`, `Backlit Graphic Plane`, `Reception Counter`, `Base Plinth`) using `.sdetail-cap-ray` paths animated with GSAP `DrawSVGPlugin`.
