# Phase 22 — Technical SEO, Reference Fidelity & Client Approvals (`SRV-04`)

## 1. Technical SEO & Pre-Launch Indexing Guard

Verified live DOM metadata on `/services/mice-corporate-travel`:
- **`document.title`:** `MICE & Corporate Travel | The Hype Co.`
- **`meta[name="description"]`:** `Explore The Hype Co.'s MICE and corporate travel services, including meetings, incentives, conferences, exhibitions and corporate experience coordination.`
- **`meta[name="robots"]`:** `noindex, nofollow` (enforced strictly across all non-home and pre-launch routes).
- **`link[rel="canonical"]`:** `null` (omitted intentionally until an approved production domain is configured via `VITE_SITE_URL`).

---

## 2. Reference Comparison Boards (`1920×1080` to `320×568`)

Generated `5` side-by-side `ffmpeg` visual comparisons in `docs/phase-22/verification/comparisons/` against Two26 detail references (`1920×1080`, `1440×900`, `768×1024`, `390×844`, `320×568`):
- Preserved Two26 Studio design tokens (`#FDF8F5`, `#FF5400`, `#F9E2E1`, `#F3E6DE`, `#000000`), fluid oversized `Barlow Condensed` headlines, sticky intro rhythm, expandable format list, related cards, and orange shared Footer.
- Original MICE-specific visual solutions: four headline-anchored scope pills (`Meetings`, `Incentives`, `Conferences`, `Exhibitions`), `3D-MICE-HERO` orbital globe hero visualization, `M-I-C-E` typographic + photographic format rows, 5-stage `EVERY JOURNEY, CONNECTED.` SVG track, and `3D-MICE-CAPS` conference cutaway. No claim is made that Two26 Studio publishes an equivalent MICE route.

---

## 3. Pending Client Sign-Off Checklist Prior to Public Launch
1. Review & approve all provisional `miceContent.ts` marketing headings and descriptions with Javed K Shaikh.
2. Confirm exact extent of documented corporate travel logistics wording (`Programme & ground travel coordination`) without introducing unconfirmed travel-agency/IATA claims.
3. Supply commissioned photography/case studies of genuine **The Hype Co.** MICE engagements to progressively replace conceptual 3D & Unsplash placeholder scenes prior to `Work` / public launch.
4. Configure confirmed public domain (`VITE_SITE_URL`) and authorize removal of pre-release `noindex, nofollow`.
