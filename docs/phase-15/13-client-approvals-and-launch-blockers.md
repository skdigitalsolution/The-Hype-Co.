# 13 — Consolidated Client Approvals & Launch Blockers

Consolidated from Phases 01–14 and Phase 15 integration checks. No item below is marked approved without client sign-off.

| Item | Type | Current State | Launch Impact |
| :--- | :--- | :--- | :--- |
| Genuine Portfolio Photography & Case Studies | Asset & Content | Showcase uses illustrative stock media (`isStockVisualOnly`); Work page deferred | **Launch Blocker** (if portfolio section is published publicly) |
| Stock Media & Third-Party Signage Clearance | Legal / Editorial | `IMG-02` (kiosk branding), `IMG-04` (stadium banners), `IMG-05` (press mic logos) require review before public release | **Launch Blocker** |
| Provisional Marketing Copy Approval | Content | Hero tagline, About manifesto, Showcase heading, Services capsules, Execution principles, FAQ copy, Footer/Modal headlines | **Launch Blocker** |
| Authorized Form Submission Backend / Provider | Engineering | Contact Modal uses verified `mailto:` email-draft & clipboard adapter (`contactSubmission.ts`) | **Launch Blocker** (for direct server-side lead capture) |
| Approved Privacy Policy & Enquiry Notice | Legal / Compliance | Short notice shown inline (`Prepare email enquiry`); formal Privacy Policy omitted rather than fabricated | **Launch Blocker** |
| Verified Social Media URLs & WhatsApp Business Confirm | Config (`company.ts`) | All social handles & `whatsappUrl` set `undefined` to avoid fabricated links | **Optional / Client Input** |
| Transparent / Horizontal Brand Logo Variant | Branding | Original opaque square logo (`image.webp`) preserved unmodified inside header dark badge & modal toolbar | **Optional Refinement** |
| Commercial Font Licensing (`MD Nichrome` / `Neue Montreal`) | Typography | Self-hosted `SIL OFL-1.1` `Barlow Condensed` + `DM Sans` active with zero external requests | **Optional Refinement** |
