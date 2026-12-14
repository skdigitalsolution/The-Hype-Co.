# Architecture decision · retain the persistent shell

## Current dependency graph

- src/app/App.tsx → AppProviders → SmoothScrollProvider → InteractionProvider → RouterProvider. AppProviders registers plugins through the guarded animations/core/gsap.ts once. SmoothScrollProvider uses animations/core/lenis.ts (1.1 duration, syncTouch false, autoRaf false, ticker to Lenis, scroll to ScrollTrigger.update). Keep the provider’s reduced-motion fallback and lock handling.
- src/app/router.tsx uses createBrowserRouter with import.meta.env.BASE_URL. RootLayout owns the index HomePage, development-only design-system child and wildcard NotFoundFallback. APP_ROUTES.ABOUT already equals /about and PRIMARY_NAV_ITEMS already points there. There is no separate placeholder component to delete.
- RootLayout owns skip link, Preloader, Header including desktop and mobile controls, main#main-content with Outlet, and one sibling ContactModal. It runs useRouteSeo and scrolls to the hash or window top. Keep one main. Leave router, index and wildcard untouched in 17A.
- HomePage ends with Footer. Footer is route-local, reads COMPANY_CONFIG, HEADER_META_TEXT and PRIMARY_NAV_ITEMS, and opens the shared dialog. Render that same component once at the end of AboutPage. Hoisting it would double Home output and change fallback pages.

## Proposed files under src/pages/about only after approval

    AboutPage.tsx
    about.css
    data/aboutContent.ts
    sections/AboutHeroSection.tsx
    sections/StorySequence.tsx
    sections/AudienceCards.tsx
    sections/AtmosphereGallery.tsx
    sections/ShowtimeQuestions.tsx
    sections/CapabilityCloud.tsx

AboutPage composes these six components and imports Footer. StorySequence renders two alternating articles from typed data. Keep the path in their common coordinate system, with a decorative lead-in from the hero. Extract animations/aboutMotion.ts only for shared boundary calculations. Store original words and references to typed IDs in aboutContent. No service, contact or asset copies.

**Future routing.** Add a relative about child before the wildcard, lazy-loading the module with a named Component export or mapping AboutPage to Component in the lazy result. Import about.css locally with About-specific selectors. Avoid eager barrel exports and media initialization. Preserve existing navigation and preloader key. Test direct load via SPA fallback, refresh, Home return, back/forward, focus and hash after lazy resolution. Keep unimplemented service names as text.

**Shared controls.** Header keeps the real logo and navigation. Use Pill for decorative tags. The final MagneticCTA uses triggerContactAction and dialogId global-contact. Preserve the native dialog, ContactForm, mail draft/copy, Escape, focus containment, opener restoration, drawer handover and lock-owner set. No new contact route or invented endpoint. See [modal design](../../phase-14/04-global-contact-modal-architecture.md).

**Motion ownership.** Each section scopes useGSAP to its own ref. Start after hasCompletedPreloader, gate with useReducedMotion and createResponsiveMotionContext. Use MOTION_DURATION, MOTION_EASE and MOTION_STAGGER from presets as implementation defaults. Revert SplitText, matchMedia, local timelines and triggers, cancel scheduled callbacks and disconnect observers on exit. Refresh after fonts and sized images settle. Never kill all triggers, own another ticker or set body overflow. Use useDocumentVisible plus intersection, isScrollLocked, isMobileMenuOpen, isContactOpen and explicit pause state. Test StrictMode remounts and menu-to-modal transfers.

**Media.** MediaFrame supports square and card treatments. AssetVerifyImage already uses getImageSrcSet and a 768 fallback with registry alt text. Use a normal img with the same helpers where decorative alt or a different contextual description is needed. VIDEO_REGISTRY supplies poster URLs. No dependency on homepage section internals.

## Installed and lockfile versions

Compared package.json ranges, package-lock.json packages and installed package metadata. React and react-dom 19.3.1, react-router 8.5.4, TypeScript 5.9.3, Vite 8.4.2, Tailwind and @tailwindcss/vite 4.3.5, GSAP 3.15.1, @gsap/react 2.1.2 and Lenis 1.3.30 agree. ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, CustomEase and CustomBounce are registered. The last three have no demonstrated new requirement.
