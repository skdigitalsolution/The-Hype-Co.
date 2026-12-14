# Phase 21.1 — MICE & Corporate Travel (`/services/mice-corporate-travel`) Status Audit

## 1. Route Implementation Boundary

In strict compliance with Phase 21.1 scoping rules (*"Audit every currently implemented page ... Do not create new service pages during this refinement phase. Do not modify unbuilt routes"*), `/services/mice-corporate-travel` (`SRV-04`) remains **unbuilt (`planned`)** during Phase 21.1 and will be implemented in its dedicated **Phase 22** development pass.

Inspecting `src/config/routes.ts` and `src/app/router.tsx`:
- Implemented service detail routes as of Phase 21.1:
  - `/services/events-live-experiences` (`SRV-01`)
  - `/services/exhibitions-trade-shows-conferences` (`SRV-02`)
  - `/services/experiential-marketing-brand-activations` (`SRV-03`)
- Future planned route (untouched by Phase 21.1 code edits):
  - `/services/mice-corporate-travel` (`SRV-04`, deferred to Phase 22)

---

## 2. How MICE (`SRV-04`) References Appear Across Currently Upgraded Routes

Even though `/services/mice-corporate-travel` itself was not built or modified, three existing overview surfaces that reference `SRV-04` were audited and upgraded safely within Phase 21.1:

| Surface | Route | What Changed for `SRV-04` | Verification Status |
| :--- | :--- | :--- | :--- |
| **Homepage Services S-Path Medallion** | `/` (`ServiceIllustration.tsx`) | Replaced the flat 2D `64×64` globe/path vector icon on node #4 (`MICE & Corporate Travel`) with a circular `PHOTO-BANQUET` hospitality venue vignette framed inside the preserved DrawSVG orbital path. | Verified crisp at `1440×900` & `390×844`. |
| **Homepage Showcase Grid Card** | `/` (`showcaseContent.ts`, `showcase-06`) | Replaced `IMG-05` (which had visible concert-hall commercial signage) with `PHOTO-PODIUM` (`4:5` unbranded keynote conference lectern on timber stage), improving editorial accuracy for corporate conferences & incentive summits. | Verified crisp (`naturalWidth > 0`) & free of third-party logos. |
| **Services Overview Feature Band** | `/services` (`#service-srv-04`) | Preserved `IMG-01` (`photo-conference-hall` / Pexels `22669860` corporate event auditorium) and `SRV-04` scope/process card, ready to link seamlessly to `/services/mice-corporate-travel` once Phase 22 activates `SRV-04` in the implemented route registry. | Verified clean, zero broken imagery. |

---

## 3. Visual Preparation Recommended for Upcoming Phase 22 (`SRV-04`)

When Phase 22 begins `/services/mice-corporate-travel`, the existing `UPGRADED_PHOTO_REGISTRY` already contains clean corporate conference & hospitality assets ready for immediate reuse:
- `PHOTO-CONF-HALL` (keynote auditorium crowd)
- `PHOTO-SEMINAR` (delegate executive workshop session)
- `PHOTO-PODIUM` (keynote speaking podium)
- `PHOTO-BANQUET` (formal hospitality evening dining setup)
- `IMG-01` (large corporate conference auditorium)
- Paired with a dedicated Phase 22 3D architectural visualization (e.g., an editorial MICE plenary & hospitality itinerary plinth studio model once image-generation quota resets).
