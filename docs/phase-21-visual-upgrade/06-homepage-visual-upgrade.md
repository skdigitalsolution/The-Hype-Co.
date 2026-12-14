# Phase 21.1 — Homepage (`/`) Visual Upgrade Documentation

## 1. Visual Audit & Upgrade Summary

The Homepage (`/`) preserves Two26 Studio's warm cream (`#FDF8F5`), vermilion (`#FF5400`), soft blush (`#F9E2E1`), and high-contrast editorial scale, while replacing 13 decorative SVG illustrations across two major homepage sections (`ServicesSection` and `ExecutionSection`) and remediating third-party signage in flagged `ShowcaseSection` stock cards.

---

## 2. Section-by-Section Changes

### A. Hero, Curved Marquee, Pinned About, FAQ & Orange Footer (Preserved)
- **Hero (`HeroSection` / `HeroMedia`):** Kept authentic event & celebration motion media (`VID-01`, `VID-02`, `VID-03`, `VID-12`, `VID-13`), typography, and preloader choreography intact.
- **Curved Marquee (`MarqueeSection`), Pinned About (`AboutSection`), Chat FAQ (`FAQSection`), Footer (`Footer`):** Untouched editorial rhythm, typography tokens, and DrawSVG/SplitText reveals preserved cleanly.

### B. Animated Services Path (`src/pages/home/ServicesSection/`)
- **Files Modified:** `ServiceIllustration.tsx`, `services.css`.
- **Before State:** Eight `64×64` flat black-and-orange stroke SVG icons (`star`, `booth`, `pulse`, `globe`, `arch`, `trophy`, `network`, `mic`) orbiting the DrawSVG S-path.
- **After State:** Each node now renders a circularly cropped real-photography or studio 3D medallion framed inside `.service-emblem-media` with subtle circular trim, while leaving `.home-services-path` DrawSVG scroll drawing and `.service-node` scroll thresholds untouched:
  - `SRV-01` (Events & Live Experiences): `3D-EVENTS-RIG` (`events-stage-rig-3d`)
  - `SRV-02` (Exhibitions & Conferences): `PHOTO-CONF-HALL` (`photo-conference-hall`)
  - `SRV-03` (Experiential & Activations): `3D-EXHIB-HERO` (`exhibitions-pavilion-hero-3d`)
  - `SRV-04` (MICE & Corporate Travel): `PHOTO-BANQUET` (`photo-banquet-decor`)
  - `SRV-05` (Weddings & Social): `3D-EXP-HERO` (`experiential-hero-3d`)
  - `SRV-06` (Sports & Entertainment): `3D-EVENTS-RIG` (`events-stage-rig-3d`)
  - `SRV-07` (Digital & Integrated): `PHOTO-PODIUM` (`photo-podium-stage`)
  - `SRV-08` (PR & Media Engagement): `PHOTO-PRESS` (`photo-press-briefing`)

### C. Interactive Execution Principles (`src/pages/home/ExecutionSection/`)
- **Files Modified:** `ExecutionIllustration.tsx`, `execution.css`.
- **Before State:** Five `180×180` flat geometric line illustrations inside `.execution-card` deck cards.
- **After State:** Each card displays an atmospheric dark vignette badge (`.execution-art` / photographic & 3D render surfaces) backed by verified visuals (`3D-SERVICES-ORBIT`, `PHOTO-CLEAN-BOOTH`, `PHOTO-STAGE-RIG`, `PHOTO-SEMINAR`, `3D-ABOUT-PORTAL`), while retaining the complete 3D stacking card fan cycle, hover cursor arrow, keyboard controls, and `execution-controls` readout (`1 / 5`..`5 / 5`).
- **Quota Note:** Standalone studio object sculptures for each principle remain queued in `04-photorealistic-3d-asset-briefs.md` once upstream generation quota resets.

### D. Animated Media Showcase (`src/pages/home/ShowcaseSection/`)
- **Files Modified:** `showcaseContent.ts`, `ShowcaseCard.tsx`, `ShowcaseMarquee.tsx`.
- **Flagged Asset Remediation:** Added explicit `upgradedPhotoId` support so previously flagged `IMG-02` (street booth) and `IMG-05` (visible commercial stage branding) slots render clean unbranded event scenes:
  - `showcase-04` -> `PHOTO-CLEAN-BOOTH` (`Modern Clean Exhibition Booth & Timber Wall`)
  - `showcase-06` (`MICE & Corporate Travel`) -> `PHOTO-PODIUM` (`Keynote Speaking Podium on Timber Stage`)
  - `mq-06` (Showcase Marquee) -> `PHOTO-PRESS` (`Press & Stage Microphone Podium`)
- **Preserved Animations:** Perspective-to-flat ScrollTrigger card entrances (`gsap`), infinite horizontal marquee velocity curve, and brush-stroke hover media transitions remain identical.
