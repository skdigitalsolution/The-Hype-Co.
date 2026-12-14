# 01 — Complete Website Visual Audit Register

**Audit Scope:** All `6` currently implemented routes in `src/config/routes.ts` and `src/app/router.tsx`:
1. `/` (`HomePage`)
2. `/about` (`AboutPage`)
3. `/services` (`ServicesPage`)
4. `/services/events-live-experiences` (`SRV-01`)
5. `/services/exhibitions-trade-shows-conferences` (`SRV-02`)
6. `/services/experiential-marketing-brand-activations` (`SRV-03`)

*(Note: `SRV-04` `/services/mice-corporate-travel` is NOT yet implemented and excluded from build edits during Phase 21.1; its future requirements are recorded in `12-mice-visual-status.md`.)*

## 1. Before Baseline Summary (`before-inventory.json`)
| Route | Before Scroll Height (`1440×900`) | `<svg>` Count | `<img>` Count | `<video>` Count |
| :--- | :---: | :---: | :---: | :---: |
| `/` | `10682` | `50` | `29` | `0` |
| `/about` | `8906` | `18` | `27` | `0` |
| `/services` | `11024` | `33` | `10` | `0` |
| `/services/events-live-experiences` | `9944` | `13` | `8` | `1` (autoplay offscreen/poster-first) |
| `/services/exhibitions-trade-shows-conferences` | `8738` | `21` | `3` | `0` |
| `/services/experiential-marketing-brand-activations` | `8699` | `21` | `3` | `0` |

## 2. Complete Visual Asset & Section Classification Matrix

| Page | Section & Component | Current Asset / SVG | Dimensions / Aspect | Visual Type | Animation Dependency | Visual Quality Issue | Classification |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | Hero (`HeroMedia.tsx`) | `VID-01`/`VID-02` + posters | `16:9` / `9:16` | Real cinema footage & poster | GSAP reveal, reduced-motion poster fallback | Appropriate live crowd atmosphere | **KEEP** |
| `/` | Curved Marquee (`MarqueeSection.tsx`) | Text track & curve SVG | Full bleed ribbon | Functional kinetic curve | GSAP marquee + ScrollTrigger | Functional motion element | **PRESERVE FUNCTIONAL SVG** |
| `/` | Services Track (`ServicesPath.tsx`) | S-curve path SVG | `viewBox` full height | Functional vector stroke | GSAP `DrawSVGPlugin` scrubbed path | Core signature path element | **PRESERVE FUNCTIONAL SVG** |
| `/` | Services Nodes (`ServiceIllustration.tsx`) | `8` flat circle emblems (`events`..`pr`) | `64×64` (`1:1`) | Flat 2D clip-art SVGs | Scrubbed scale/reveal per node | Flat geometric emblems weaken event-agency realism | **REPLACE WITH PHOTOREALISTIC 3D** |
| `/` | Showcase Marquee & Grid (`showcaseContent.ts`) | `IMG-01`, `IMG-02`, `IMG-03`, `IMG-04`, `IMG-05`, `VID-03..13` | `4:5` / `16:9` | Licensed stock photos & clips | 3D perspective settle + SVG brush hover | `IMG-02` street vendor & `IMG-04` stadium ads carry signage | **ENHANCE** (`IMG-01`/`03`/videos kept; swap flagged slots where cleaner photo found) |
| `/` | Execution Principles (`ExecutionIllustration.tsx`) | `5` flat card SVGs (`creativity`..`end-to-end`) | `180×180` (`1:1`) | Flat 2D illustrations | Interactive card stack fan & click | Flat vectors feel generic inside signature interactive deck | **REPLACE WITH PHOTOREALISTIC 3D** |
| `/about` | About Hero (`AboutPage.tsx` + `Illustration.tsx`) | Flat doorway SVG (`kind="door"`) | `600×480` (`5:4`) | Cartoon outline SVG | Hero y-slide entrance | Oversized cartoon doorway does not reflect production realism | **REPLACE WITH PHOTOREALISTIC 3D** |
| `/about` | Narrative Path (`about-story-path`) | Winding orange stroke SVG | `1440×1800` | Functional path | `DrawSVGPlugin` scroll scrub | Functional storytelling connector | **PRESERVE FUNCTIONAL SVG** |
| `/about` | Story Blocks 1 & 2 (`Illustration.tsx`) | Flat badge SVG (`pass`) & flat stage SVG (`stage`) | `600×480` (`5:4`) | Cartoon outline SVGs | Alternating scroll story rhythm | Cartoon illustrations weaken corporate credibility | **REPLACE WITH REAL PHOTOGRAPHY** |
| `/about` | Audience Cards (`Companies`, `Brands`, `Individuals`) | Same 3 repeated cartoon SVGs | `1:1` cards + modal | Flat cartoon SVGs | Interactive `.about-audience-dialog` | Duplicate cartoon drawings instead of real human/event photography | **REPLACE WITH REAL PHOTOGRAPHY** |
| `/about` | Atmosphere Gallery (`AboutPage.tsx`) | `6` stock posters (`VID-07`, `VID-14`, `IMG-01`, `IMG-03`, `VID-11`, `VID-13`) | `400×400` (`1:1`) | Licensed stock images | Opposing infinite GSAP marquees | Cohesive atmosphere gallery | **KEEP / ENHANCE** |
| `/services` | Hero Graphic (`ServicesHeroArt.tsx`) | Rounded box + flat circles SVG | `420×260` (`16:10`) | Flat diagram + orbit stroke | Orbit path animation | Geometric flat box lacks tactile dimensionality | **REPLACE WITH PHOTOREALISTIC 3D** (preserve orbit hook) |
| `/services` | `SRV-01`, `04`, `05`, `06`, `07` Features | `IMG-01`/`03`, `VID-03`/`05`/`07`/`08`/`12` | `16:9` / `3:2` | Real stock photo & lazy video | Single-active video coordinator | Appropriate realistic visuals | **KEEP** |
| `/services` | `SRV-02` Exhibition Feature (`ServicesHeroArt.tsx`) | `ServicesExhibitionDiagram` flat truss rectangle | `640×480` (`4:3`) | Flat 2D schematic SVG | Scroll reveal | Looks synthetic beside video/photo features | **REPLACE WITH REAL PHOTOGRAPHY** (plus 3D conceptual option) |
| `/services` | `SRV-03` Activation Feature (`service-srv-03`) | `IMG-02` street stall proxy (`hasThirdPartySignage: true`) | `3:4` portrait | Street stall photo | Scroll reveal | Visible storefront signage; noisy public stall background | **REPLACE WITH REAL PHOTOGRAPHY** (clean unflagged activation) |
| `/services` | `SRV-08` PR & Media Feature | `IMG-05` broadcast mic photo | `3:2` landscape | Press coverage photo | Scroll reveal | Contains visible TV mic logos (`hasThirdPartySignage: true`) | **REPLACE WITH REAL PHOTOGRAPHY** (clean unbranded briefing if available) |
| `/services` | Integrated Capabilities Track | Curved dual orange track SVG | `1200×180` | Functional track | `DrawSVGPlugin` scrub | Functional cluster progression stroke | **PRESERVE FUNCTIONAL SVG** |
| `SRV-01` | Hero & Gallery (`EventsLiveExperiencesPage`) | `VID-05`/`03`/`06`/`09` + `IMG-01` | `16:9` / `4:3` | Real event photos & videos | Single-active slot + intersection pause | Realistic cinematic media | **KEEP** (enrich categories/production visual context) |
| `SRV-01` | Capabilities Art (`EventsProductionArt.tsx`) | Flat truss + light beam rect SVG | `460×320` (`4:3`) | Flat vector diagram | `.sdetail-cap-ray` DrawSVG beams | Flat dark-band vector beside rich photography | **REPLACE WITH PHOTOREALISTIC 3D** (preserve `.sdetail-cap-ray` overlay) |
| `SRV-02` | Hero Art (`ExhibitionHeroArt.tsx`) | Flat isometric wireframe SVG + 4-item legend | `1200×620` (`~16:9`) | Flat schematic SVG | `.exhib-hero-draw` DrawSVG paths | Wireframe booth lacks real materials, light & depth | **REPLACE WITH PHOTOREALISTIC 3D** (keep HTML zone legend) |
| `SRV-02` | Assembly Showcase (`ExhibitionAssemblyArt.tsx`) | `6` flat vector SVG polygon layers | `920×520` (`16:9`) | Flat layer SVG | Interactive 6-stage tabs & scroll scrub | Line-art polygon stack looks flat | **REPLACE WITH PHOTOREALISTIC 3D** (6 perspective-locked progressive renders + semantic tabs) |
| `SRV-02` | Display Capabilities (`ExhibitionDisplayArt.tsx`) | Exploded diamond vector SVG | `360×440` (`4:5`) | Flat exploded vector | `.sdetail-cap-ray` DrawSVG lines | Flat schematic shapes | **REPLACE WITH PHOTOREALISTIC 3D** (preserve `.sdetail-cap-ray` overlay) |
| `SRV-02` | Exhibition Process Track | Stepped polyline SVG | `1200×110` | Functional path | `DrawSVGPlugin` scrub | Architectural route stroke | **PRESERVE FUNCTIONAL SVG** |
| `SRV-03` | Hero Art (`ActivationHeroArt.tsx`) | Orbital vector circles + station boxes | `1200×620` (`~16:9`) | Flat vector hub | `.exp-hero-draw` DrawSVG paths | Abstract flat icons vs real activation presence | **REPLACE WITH PHOTOREALISTIC 3D** (keep HTML zone legend) |
| `SRV-03` | Experience Journey (`ActivationJourney.tsx`) | Radial SVG node diagram + tabs + readout | `920×520` (`16:9`) | Interactive vector hub | Dual scroll + keyboard/pointer 5-stage sync | Center hub & frame look purely 2D | **ENHANCE / LAYER PHOTOREALISTIC 3D** beneath functional SVG node path |
| `SRV-03` | Capabilities Art (`ActivationCapabilityArt.tsx`) | Flat black pentagon SVG | `360×440` (`4:5`) | Flat polygon vector | `.sdetail-cap-ray` DrawSVG lines | Abstract geometric shape | **REPLACE WITH PHOTOREALISTIC 3D** (preserve `.sdetail-cap-ray` overlay) |
| `SRV-03` | Ribbon Process Track | Looped SVG ribbon path | `1200×110` | Functional path | `DrawSVGPlugin` scrub | Functional milestone stroke | **PRESERVE FUNCTIONAL SVG** |
| Global | Brand Logo (`BRAND-01`), Magnetic Arrows, Header, Footer, ContactModal, UI Icons | `image.webp` logo, arrow strokes, nav controls | `1:1`, icons | Brand identity & functional UI | Magnetic hover, modal transitions | Original brand assets must stay unmodified | **PRESERVE FUNCTIONAL SVG / BRAND** |
