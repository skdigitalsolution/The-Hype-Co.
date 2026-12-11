# 01 — Global Layout & Application Shell Architecture

## 1. Phase 06 Scope & Architectural Boundaries
Phase 06 delivers the persistent global shell for **THE HYPE CO.** inside `C:\Users\Home\Desktop\the-hype-co`:
- Persistent global [Header.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Header/Header.tsx) (`DesktopNavigation` + `MobileNavigation`)
- Animated `#F9E2E1` Blush [Preloader.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Preloader/Preloader.tsx)
- Reusable [MagneticCTA.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/MagneticCTA.tsx)
- Coordinated [InteractionProvider.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/InteractionProvider.tsx) and [SmoothScrollProvider.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/SmoothScrollProvider.tsx) (`Lenis 1.3.30` + `GSAP ScrollTrigger 3.15.1`)
- Temporary verification surface [ShellVerificationPage.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/development/ShellVerificationPage.tsx) wired at `/` in [router.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/app/router.tsx), while preserving [DesignSystemPage.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/development/DesignSystemPage.tsx) at `/dev/design-system` in development mode.

No Homepage Hero, Homepage Marquee, Pinned About, Services Path, Testimonials, FAQ, Contact Modal, Footer, or secondary pages were built in Phase 06.

## 2. Provider Hierarchy & Persistent Shell Flow
Mounted once at application root in [AppProviders.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/AppProviders.tsx):
1. `registerGsapPlugins()` registers `useGSAP`, `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `MotionPathPlugin`, `CustomEase`, `CustomBounce` once across StrictMode mounts.
2. `SmoothScrollProvider` (`enabled={true}`) manages the single `Lenis` instance.
3. `InteractionProvider` sits inside `SmoothScrollProvider` so ref-counted overlay locks (`'preloader'`, `'mobile-menu'`, future `'contact-modal'`) stop and start Lenis deterministically.
4. Inside `RouterProvider` -> [RootLayout.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/layouts/RootLayout.tsx): `<Header />` remains mounted outside `<main><Outlet /></main>`, preventing header teardown or preloader re-execution on route navigation.

## 3. CSS Cascade Layer Protection
During Phase 06 browser testing, importing component stylesheets directly in TSX files caused `@layer components` to emit before `@layer base` in Vite's production bundle, letting Tailwind Preflight override custom component padding and SVG rules. Locking layer precedence explicitly in [index.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/index.css):
```css
@layer theme, base, components, utilities;
@import 'tailwindcss';
...
@import '../components/layout/Header/header.css';
@import '../components/layout/Preloader/preloader.css';
```
permanently eliminated those cascade conflicts across development and production builds.
