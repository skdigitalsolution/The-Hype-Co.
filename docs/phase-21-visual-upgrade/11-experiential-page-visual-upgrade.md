# Phase 21.1 — Experiential Marketing & Brand Activations (`SRV-03`) Visual Upgrade Documentation

## 1. Visual Audit & Upgrade Summary

Inspected `/services/experiential-marketing-brand-activations` (`SRV-03`) across Desktop (`1440×900`) and Mobile (`390×844`):
- Category showcase photography was already grounded and preserved (`03` audience engagement zones).
- **Identified Weaknesses:** Three prominent diagrammatic illustrations—the **Hero** radial activation hub frame (`ActivationHeroArt.tsx`), the central node inside **`FROM ATTENTION TO INTERACTION.`** (`ActivationJourney.tsx`), and the **Capabilities** exploded totem (`ActivationCapabilityArt.tsx`)—rendered purely as flat geometric vector shapes.

---

## 2. Implemented Upgrades

**Modified Files:** `src/pages/service-detail/experiential-marketing-brand-activations/ActivationHeroArt.tsx`, `ActivationJourney.tsx`, `ActivationCapabilityArt.tsx`, `experiential.css`.

### A. Radial Experiential Pavilion Hero (`ActivationHeroArt.tsx`)
- Replaced flat SVG concentrically ringed floor schematic with **`3D-EXP-HERO` (`experiential-hero-3d`)** — tactile architectural model of a circular dark oak/obsidian central totem encircled by blush pink perimeter seating/interaction bays and `#FF5400` accent arcs (`1280×720` WebP).
- Kept interactive `.exp-hero-draw` frame + callout leader-line pins (`01 Central Engagement Totem`, `02 Tactile Demo & Display Arcs`, `03 Audience Circulation Ring`) and responsive callout legend tiles intact.

### B. Interactive 5-Stage Audience Journey Ring (`ActivationJourney.tsx`)
- Upgraded the center hub from a plain solid circle (`#FF5400` ring) to a circular **`clipPath`-masked 3D architectural medallion** sourced from `3D-EXP-HERO` centered cleanly inside the orbital path (`<clipPath id="exp-hub-clip">`).
- Preserved all GSAP ScrollTrigger scrub syncing, manual tablist selection (`01 Discover` through `05 Remember`), ArrowUp/ArrowDown keyboard focus movement, `.exp-svg-node.is-reached` / `.is-current` ring choreography, and live status pill (`Stage 03 of 05`).
- Dedicated standalone `experiential_journey_core_3d` brief archived in `04-photorealistic-3d-asset-briefs.md` for optional batch swap post quota reset.

### C. Tactile Capabilities Totem (`ActivationCapabilityArt.tsx`)
- Replaced flat stacked capability box SVG with **`3D-EXP-CAPS` (`experiential-caps-3d`)** architectural vertical kiosk & tactile monolith composition (`864×1152` portrait WebP) with preserved `.sdetail-cap-ray` DrawSVG light paths.
