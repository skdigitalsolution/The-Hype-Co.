# 08 — Contact Preselection, Services Overview Integration & Related Services

## 1. `SRV-01` Contact Preselection & Draft Safety
- Clicking `Discuss Your Event` invokes `triggerContactAction(event, { serviceId: 'SRV-01' })`.
- Verified live (`phase19-qa-report.json`): `#contact-service` populated cleanly with `"SRV-01"`; typing `"Rohan Kapoor"`, closing, and clicking `Enquire` on complementary `SRV-02` preserved `"Rohan Kapoor"` + `"SRV-01"`, opened `.contact-preselect-banner` (`"Preserve your current service choice or switch to Exhibitions, Trade Shows & Conferences?"`), and switched to `"SRV-02"` on explicit confirmation.

## 2. Services Overview & Related Navigation
- **Services Overview (`ServiceFeature.tsx`):** Reads `isServiceDetailImplemented('events-live-experiences')` and displays `Explore Service` (`<Link to="/services/events-live-experiences">`) alongside `Enquire about Events & Live`. `SRV-02`..`SRV-08` retain honest `Dedicated guide planned (/services/...)` labels without broken links (`srv02ExploreLinksCount: 0`).
- **Parent Header & Mobile Nav:** Updated [NavigationLink.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Header/NavigationLink.tsx) and [MobileNavigation.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Header/MobileNavigation.tsx) so `Services` stays marked `aria-current="page"` / `data-active="true"` while browsing `/services/events-live-experiences`.
- **Related Services (`events_related.png`):** Links complementary unbuilt services (`SRV-02`, `SRV-03`, `SRV-06`) cleanly to `/services#service-srv-xx` + `Enquire`, paired with `← Back to All Services`.
