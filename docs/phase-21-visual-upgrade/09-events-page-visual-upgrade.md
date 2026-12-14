# Phase 21.1 — Events & Live Experiences (`SRV-01`) Visual Upgrade Documentation

## 1. Scope & Visual Audit

Inspected `/services/events-live-experiences` across Desktop (`1440×900`) and Mobile (`390×844`):
- **Hero Stage, Editorial Scoped Layout & Atmosphere Gallery:** Already grounded with verified real video (`VID-04`, `VID-05`) and high-impact photography (`IMG-01`). Preserved cleanly.
- **Identified Visual Weakness:** The **Capabilities section (`BEHIND EVERY EXPERIENCE.`)** featured a flat stylized vector icon representing overhead truss lighting over a rounded peach stage rectangle (`EventsProductionArt.tsx`). Compared to the real video and audience photography elsewhere on `SRV-01`, the flat vector undermined technical credibility for corporate launches and concerts.

---

## 2. Implemented Upgrade

**Modified File:** `src/pages/service-detail/events-live-experiences/EventsProductionArt.tsx`.

- **Replaced Flat Stage Illustration with `3D-EVENTS-RIG` (`events-stage-rig-3d`):** Dark architectural 3D studio render showing structural black box-truss framing, suspended stage lighting fixtures, PA array cabinets, and a tiered timber/obsidian live performance stage (`1152×864`, responsive `480w / 768w / 1280w` WebP).
- **Preserved Animated DrawSVG Lighting Cones:** Maintained `.sdetail-cap-ray` GSAP DrawSVG rays seamlessly projected from the upper truss bar down onto the stage deck so the scroll-triggered light beam sweep retained full interactivity over the photorealistic 3D rig.
- **Visual Verification:** Inspected side-by-side (`compare_events_caps.png`): dark architectural stage frame integrates cleanly alongside the 6 `#F3E6DE` numbered capability cards (`01` through `06`) with crisp corner rounding, high text legibility, and zero layout shifts.
