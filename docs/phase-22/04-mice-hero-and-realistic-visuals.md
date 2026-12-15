# Phase 22 — MICE Hero & Photorealistic 3D Asset Production

## 1. Generated Photorealistic 3D Studio Renders

Both planned Phase 22 conceptual 3D assets generated cleanly via `image-generator` (upstream quota clear), underwent visual inspection for zero text/watermarks/airline branding, were archived in `source-assets/visual-upgrade/original-3d-renders/`, and were processed via isolated `tools/media-processing/node_modules/sharp` into responsive WebPs inside `public/assets/visual-upgrade/3d/`:

| Registry ID | Slug & Production Variants | Natural Dims (`1280w`) | Aspect | Explicit Provenance & Disclosure |
| :--- | :--- | :--- | :--- | :--- |
| **`3D-MICE-HERO`** | `mice-hero-3d` (`480w`: `10,354 B`, `768w`: `20,138 B`, `1280w`: `38,824 B`) | `1280 × 720` | `16:9` | Original Nano Banana 3D conceptual studio render (Phase 22): obsidian metallic wireframe globe + burnt-orange orbital ribbon + stone plinth + folio case on `#F9E2E1` blush backdrop. Disclosed in caption as conceptual coordination model, never an airline route map. |
| **`3D-MICE-CAPS`** | `mice-caps-3d` (`480w`: `25,504 B`, `768w`: `50,942 B`, `1280w`: `62,794 B`) | `864 × 1152` | `3:4` | Original Nano Banana 3D conceptual studio render (Phase 22): three-tier pale oak and cream mineral conference amphitheater cutaway crowned by matte obsidian briefing ring. Layered beneath `.sdetail-cap-ray` DrawSVG light arc. |

---

## 2. Hero Pill Composition & DrawSVG Layering

- Four hero scope labels (**Meetings**, **Incentives**, **Conferences**, **Exhibitions**) anchor directly to `.sdetail-hero-heading-wrap` around `BUSINESS / IN MOTION.` on desktop `>= 768px` (`sdetail-hero-pill-anchor-{a,b,c,d}` handling position without transforms while inner `.sdetail-hero-pill` handles CSS rotation and GSAP `scale: 0 → 1`).
- On viewports `< 768px`, pills transition cleanly into static flex-wrap alignment below the headline (`transform: none`) with zero clipping or overlap against the header.
- Inside `MiceHeroArt.tsx`, `.mice-hero-draw` SVG paths animate over `3D-MICE-HERO` (`pointer-events: none`) linking numbered coordinate tags `01–04` to the HTML legend below.
