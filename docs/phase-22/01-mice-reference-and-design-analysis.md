# Phase 22 — Reference Analysis & Design Alignment (`SRV-04`)

## 1. Reference Strategy & Global Design Lock

Two26 Studio (`https://two26.studio/`, `/about`, `/work`, and detail pages `/work/heygluco`, `/work/tanti-maria`, `/work/bagel-bar`) remains the fixed creative reference alongside `docs/GLOBAL-DESIGN-LOCK.md`:
- No direct equivalent `/services/mice-corporate-travel` page exists on Two26 Studio; therefore **The Hype Co.** adapts the established Two26 project-detail editorial rhythm (`ServiceDetailLayout`, oversized uppercase `Barlow Condensed` display headlines, warm cream `#FDF8F5` / blush `#F9E2E1` / putty `#F3E6DE` surfaces, vermilion `#FF5400` accents, sticky two-column editorial intro, expandable numbered format directory, 5-stage process arc, MagneticCTA contact section, related service links, and shared orange Footer).
- No generic travel-agency template patterns, flight-booking widgets, card carousels, or star ratings are introduced.
- Desktop navigation remains fixed to `Home`, `About`, `Services`, `Work`, centered transparent H emblem + `"The Hype Co."`, and the `Let's Talk` modal trigger.

---

## 2. MICE-Specific Editorial Adaptations

| Band | Composition Choice | Grounding Rationale |
| :--- | :--- | :--- |
| **01 Hero (`BUSINESS IN MOTION.`)** | Editorial 2-line display H1 with 4 headline-anchored floating labels (`Meetings`, `Incentives`, `Conferences`, `Exhibitions`) + centered 16:9 `3D-MICE-HERO` globe & orbital ribbon render. | Preserves `ServiceDetailHero` editorial silhouette while supporting all four MICE acronyms (`M`, `I`, `C`, `E`) with Phase 21.3 separated anchor/rotation transforms. |
| **02 Intro (`BRING BUSINESS TOGETHER.`)** | Two-column sticky narrative + `PHOTO-CONF-HALL` corporate audience visual + scrub-lit narrative reveal. | Grounds abstract corporate planning in realistic plenary room atmosphere. |
| **03 Formats (`FOUR WAYS TO CONNECT.`)** | Expandable rows displaying oversized `M`, `I`, `C`, `E` letter typography paired with unbranded `4:3` photographic thumbnails (`MiceFormatThumb`). | Replaces flat stroke icons with genuine conference, banquet, seating, and modular exhibition photography. |
| **04 Corporate Journey (`EVERY JOURNEY, CONNECTED.`)** | Interactive 5-stage tablist (`01 The Brief` → `05 Completion`) paired with crossfading real photography, a 5-node connected SVG orbital route bar, and discrete `ScrollTrigger` sync (`mice-journey-stages`). | Conveys end-to-end corporate logistics progression honestly without inventing live travel bookings or flight paths. |
| **05 Capabilities (`BEYOND THE BOARDROOM.`)** | Sticky left `3D-MICE-CAPS` architectural amphitheater cutaway + DrawSVG light arc beside 6 `#F3E6DE` factual coordination pillars. | Upgrades vector diagrams cleanly to tactile studio 3D architecture. |
| **06 Process (`FROM BRIEF TO BUSINESS EXPERIENCE.`)** | Ribbon-variant `DrawSVGPlugin` curve (`ServiceProcessSection`) unifying 5 sequential delivery steps. | Reuses Phase 19/21 shared horizontal milestone animation cleanly. |
