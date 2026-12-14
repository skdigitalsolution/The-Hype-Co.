# Phase 21.1 — Animation Preservation & Hybrid 3D / DrawSVG Layering Architecture

## 1. Core Architectural Principle

Upgrading visual surfaces from flat vector artwork to photorealistic photography and 3D renders was executed **strictly non-destructively with respect to motion choreography**. Every existing GSAP (`3.15.1`), `DrawSVGPlugin`, `SplitText`, `ScrollTrigger`, Lenis smooth scroll (`1.3.30`), and React interaction pattern across Phases 06–21 remains active and deterministic.

---

## 2. Hybrid Layering Patterns Implemented

| Pattern | Routes / Components | How Motion & Photorealistic Media Coexist |
| :--- | :--- | :--- |
| **1. Responsive Raster Base + SVG DrawSVG Overlay** | `/about` (`AboutPage.tsx`), `/services` (`ServicesHeroArt.tsx`), `SRV-01` (`EventsProductionArt.tsx`), `SRV-02` (`ExhibitionHeroArt.tsx`, `ExhibitionDisplayArt.tsx`), `SRV-03` (`ActivationHeroArt.tsx`, `ActivationCapabilityArt.tsx`) | An explicit HTML/CSS container hosts `<img srcSet="..." sizes="..." loading="..." decoding="async" />` using `UPGRADED_PHOTO_REGISTRY` or `RENDER_3D_REGISTRY`, while an absolutely positioned `pointer-events: none` `<svg>` overlay runs `gsap.fromTo(..., { drawSVG: ... })` traces (story ribbons, orbital paths, spotlight cones, corner blueprints, callout leader lines) directly in front or behind without distorting raster aspect ratios. |
| **2. Circular Cropped Medallions on Scroll Path Nodes** | `/` (`ServiceIllustration.tsx` + `services.css`), `/services` (`ServiceFeature`) | Preserved `.home-services-path` `DrawSVGPlugin` scroll progression and `.service-node` scroll thresholds (`0..7`). Inside each circular `.service-emblem-media` frame, crisp high-DPI photography/3D renders scale cleanly (`object-fit: cover`) inside circular masks matching node diameter (`64px` / responsive). |
| **3. Camera-Locked Crossfading 3D Stage Plates + Interim Wireframe Layer** | `SRV-02` (`ExhibitionAssemblyArt.tsx` + `exhibitions.css`) | Five isolated `16:9` renders share identical 3/4 isometric framing so active stage transitions crossfade cleanly (`opacity` transition on `.exhib-stage-img.is-active`) with zero image jumping; Stage 02 layers an exact isometric steel frame SVG over Stage 01 (`3D-EXHIB-STAGE-01`) preserving all 6 progressive `data-exhib-layer` pips and `Stage XX of 06` aria-live state. |
| **4. SVG `<clipPath>` Medallion Inside Orbital Ring** | `SRV-03` (`ActivationJourney.tsx`) | Embeds `<image href={centerHubImg} clipPath="url(#exp-hub-clip)" />` cleanly inside the vector orbital SVG coordinate space (`viewBox="0 0 920 520"`), ensuring the centerpiece moves in exact lockstep with vector orbital rings, dashed radial spokes, and active stage badge transitions at every breakpoint. |
| **5. 3D Fan Deck Preservation on Interactive Stack** | `/` (`ExecutionSection.tsx`, `ExecutionIllustration.tsx`, `execution.css`) | Card geometry, drag/click 3D fan transitions (`fanPosition`), apex lift timing, and keyboard controls remain identical; `.execution-art` inside each card swaps vector icons for bordered 3D/photo surfaces. |

---

## 3. Reduced Motion (`prefers-reduced-motion: reduce`) & GPU Budget Compliance

- **No New Continuous `backdrop-filter` or Expensive Blur Shaders:** Visual upgrades rely purely on native decoded WebP images (`480w / 768w / 1280w` < `60 KB` per 3D render!) and CSS opacity/transform transitions.
- **Reduced Motion Safe:** When `prefers-reduced-motion: reduce` is enabled, DrawSVG reveals and ScrollTrigger scrub animations snap directly to completed visual states without losing imagery visibility or overlapping callout badges.
