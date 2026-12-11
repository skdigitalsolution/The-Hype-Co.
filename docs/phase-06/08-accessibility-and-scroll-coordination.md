# 08 — Accessibility & Scroll-Lock Coordination

## 1. Centralized Owner-Keyed Scroll Lock ([InteractionProvider.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/InteractionProvider.tsx))
Prevents overlays from fighting over `overflow` or Lenis playback:
- Maintained in `locksRef` (`Set<string>`) with reactive telemetry (`activeScrollLocks`, `isScrollLocked`).
- Known owners in Phase 06: `'preloader'` and `'mobile-menu'` (plus clean slot ready for future `'contact-modal'`).
- Invoking `lockScroll(ownerId)` toggles `.hype-scroll-locked` (`overflow: hidden; overscroll-behavior: contain;`) on `<html>` / `<body>` and calls Lenis `.stop()`.
- Invoking `unlockScroll(ownerId)` restores scrolling and Lenis `.start()` **only when `locksRef.current.size === 0`**, ensuring closing one overlay never prematurely unlocks scrolling while another active overlay holds a lock.

## 2. Keyboard Navigation, Focus Containment & Background Inertness
- Desktop & mobile pills preserve clear `:focus-visible` orange outline (`2px solid #FF5400`, verified in [04_keyboard_focus_about_pill.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/interactions/04_keyboard_focus_about_pill.png)).
- Mobile drawer traps `Tab` / `Shift+Tab` between `triggerRef` and visible drawer items, handles `Escape` closure cleanly, and returns focus directly to `triggerRef`.
- [RootLayout.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/layouts/RootLayout.tsx) toggles HTML `inert` on `<header>` wrap (`isPreloaderActive`) and `<main>` (`isPreloaderActive || isMobileMenuOpen`) cleanly, removing background links from keyboard reach and screen readers whenever a modal curtain is open.
- **Improvement over Reference:** Unlike Two26 Studio's static `html, body { position: fixed; overflow: hidden; }`, THE HYPE CO. only restricts overflow dynamically during active overlays and never impairs standard anchor navigation or text zoom.
