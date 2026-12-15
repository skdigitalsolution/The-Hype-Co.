# Final website architecture

Four main pages only: /, /about, /services, /work. Header navigation, centered logo, regional information, magnetic CTA and mobile menu files are unchanged. No route/provider configuration changes were necessary.

Eight detail slugs remain canonical in src/data/services.ts and src/types/service.ts:

- events-live-experiences
- exhibitions-trade-shows-conferences
- experiential-marketing-brand-activations
- mice-corporate-travel
- weddings-social-celebrations
- sports-entertainment
- digital-integrated-communication
- pr-media-engagement

Only the first three service detail pages are implemented. /work remains an existing reserved destination handled by the current fallback, not a completed portfolio. Future genuine case studies may use /work/:slug. APP_ROUTES.CONTACT (/contact) is a superseded reserved constant, not a new page; retain until final integration audits references. No /gallery, /our-process or /get-a-quote routes were created. Process belongs to About, gallery to Work and contact/quote to the global modal. No Phase 22 work or public deployment.
