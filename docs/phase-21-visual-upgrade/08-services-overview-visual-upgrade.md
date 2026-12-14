# Phase 21.1 — Services Overview Page (`/services`) Visual Upgrade Documentation

## 1. Visual Audit & Upgrade Summary

`/services` combines an editorial Hero orbital display (`BIG IDEAS. REAL EXPERIENCES.`), a horizontal service pill navigator, eight staggered `ServiceFeature` media/copy rows covering all eight **The Hype Co.** service disciplines, and the shared approach + contact bands. Phase 21.1 replaces the Hero flat box SVG, replaces the flat `SRV-02` architectural exhibition diagram, upgrades radial section category emblems, and replaces flagged `IMG-02` and `IMG-05` slots with crisp unbranded Unsplash photography.

**Modified Files:** `src/pages/services/components/ServicesHeroArt.tsx`, `src/pages/services/components/ServiceMedia.tsx`, `src/pages/services/data/servicesPageContent.ts`.

---

## 2. Upgraded Visual Slots

| Component / Row | Previous Visual | Upgraded Phase 21.1 Visual | Preserved Mechanics |
| :--- | :--- | :--- | :--- |
| **Hero Figure (`ServicesHeroArt.tsx`)** | Flat SVG pill diagram inside boxed frame (`width="100%" viewBox` orange line + white pills). | **`3D-SERVICES-ORBIT` (`services-orbit-3d`)** tactile architectural scale maquette showing blush/cream rotary platforms on a vermilion orbital track, layered cleanly with the translucent `.services-hero-orbit` DrawSVG wave overlay. | GSAP orbital stroke animation (`servicesPageMotion.ts`), floating pills (`Concept to Ground`, `8 Core Disciplines`), and responsive proportions preserved intact. |
| **`SRV-02` Feature Frame (`ServicesExhibitionDiagram` inside `ServicesHeroArt.tsx`)** | Flat geometric rectangle + orange booth outline vector. | **`3D-EXHIB-HERO` (`exhibitions-pavilion-hero-3d`)** architectural 3D exhibition pavilion render (`1280×720`) paired with transparent `"Original 3D Architectural Pavilion Visualization"` caption. | Connects seamlessly to interactive `/services/exhibitions-trade-shows-conferences`. |
| **`SRV-03` Feature Media (`Experiential Marketing & Brand Activations`)** | Flagged `IMG-02` (public outdoor tent stall). | **`PHOTO-NETWORKING` (`photo-networking-hall`)** via new `upgradedPhotoId` pipeline in `ServiceMedia.tsx` & `servicesPageContent.ts` — authentic indoor hall audience beneath structural lighting truss and projection screen. | Dual-photo layering / reveal transitions (`ServiceMedia`) preserved identically. |
| **`SRV-08` Feature Media (`PR & Media Engagement`)** | Flagged `IMG-05` (visible commercial festival stage branding). | **`PHOTO-PRESS` (`photo-press-briefing`)** unbranded briefing microphone inside dark ambient hall. | Service row ordering, copy accuracy, and CTA enquiry preselection preserved cleanly. |
| **Category Eyebrow Emblems (`ServiceFeature`)** | Plain geometric stroke icons beside `(01..08)`. | Crisp circular miniature crop badges matching upgraded photography and 3D renders. | Preserved accessible `aria-hidden="true"` visual flair alongside real visible section numbering. |
