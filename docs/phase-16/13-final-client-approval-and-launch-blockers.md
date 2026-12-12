# 13 — Final Client Approvals & Public Launch Blockers

Although **Phase 16 homepage engineering, technical SEO architecture, and responsive browser QA** are complete cleanly, **public production launch remains blocked** until THE HYPE CO. reviews and signs off on the following outstanding client items:

## Blocking Items Required Before Public Indexing / Release
1. **Official Public Domain Confirmation (`VITE_SITE_URL`):** Client must supply the final production HTTPS domain before enabling `<link rel="canonical">`, `og:url`, JSON-LD absolute URLs, `sitemap.xml`, or switching `robots.txt` / `<meta name="robots">` from `noindex, nofollow`.
2. **Real Portfolio Photography & Case Studies:** Currently `ShowcaseSection` displays `6` non-clickable illustrative stock media cards with an explicit editorial disclaimer (`isStockVisualOnly`). Real Hype Co. project assets and case study details remain required prior to public portfolio release or Phase 19 (`/work`) development.
3. **Editorial / Legal Review of Stock Third-Party Signage:** Existing Phase 01–03 stock clearance flags remain open on `IMG-02` (street kiosk), `IMG-04` (stadium perimeter sponsors), and `IMG-05` (press microphone logos).
4. **Provisional Marketing Copy Sign-Off:** Client review of Hero headline (`WE DON'T JUST CREATE EVENTS. WE CREATE HYPE.`), pinned About manifesto, Showcase heading, Services capsules, `ExecutionSection` 5 principles, `FAQSection` 8 Q&As, Footer headline (`LET'S MAKE SOME HYPE.`), and Contact modal labels.
5. **Authorized Contact Form Backend (`VITE_CONTACT_MODE=endpoint`):** Currently `ContactModal` prepares structured `mailto:` drafts and offers clipboard copy honestly. If automated CRM / transactional email delivery is required, client must authorize an endpoint or email provider.
6. **Formal Privacy Policy & Enquiry Notice:** Currently omits a legal Privacy Policy route rather than inventing placeholder legal prose. Client-approved privacy notice / policy text is required before collecting live production leads via server endpoints.

## Optional Non-Blocking Refinements
- **Standalone Favicon / Simplified Mark:** Small `16x16` and `32x32` favicons currently downsample the square logo cleanly with the orange circular `H` recognizable while tiny beneath-wordmark tagline text blurs; a dedicated square monogram SVG/PNG could improve micro-tab crispness.
- **Verified Social Media / WhatsApp Business Links:** Omitted (`undefined`) in `src/config/company.ts` until confirmed handles are supplied.
- **Commercial Fonts (`MD Nichrome` & `Neue Montreal`):** Currently substituted with `SIL OFL-1.1` self-hosted `Barlow Condensed` and `DM Sans` cleanly.
