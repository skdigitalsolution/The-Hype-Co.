# 06 — Media Playback & Loading Audit

Comprehensive audit of Hero and Showcase video loading, visibility scheduling, fallback safety, and production asset inventory compliance.

## 1. Unified Visibility & Overlay Pause Architecture (Refined in Phase 15)

A shared browser-tab hook ([useDocumentVisible.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/hooks/useDocumentVisible.ts)) and overlay state check (`isMobileMenuOpen || isContactOpen`) now govern every continuous animation and `<video>` element across the homepage:

- **[HeroMedia.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/HeroMedia.tsx):** Previously lacked `IntersectionObserver`, `document.hidden`, and overlay checks (baseline showed `hero-desktop-720p.mp4` remaining `paused: false` behind open Contact Modal). Refined to pause offscreen (`rootMargin: '120px 0px'`), on hidden tab, and during overlays, while tracking explicit `userPaused` separately so returning from modal or tab switch never overrides user pause.
- **[MarqueeSection.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/MarqueeSection.tsx):** Pauses curved ribbon `startOffset` tween during `isMobileMenuOpen || isContactOpen` without altering user `paused` state; added `aria-pressed={paused}`.
- **[ShowcaseMarquee.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/ShowcaseMarquee.tsx):** Pauses RAF ticker math and horizontal reel videos during overlays while preserving `isPaused` toggle.
- **[ShowcaseCard.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ShowcaseSection/ShowcaseCard.tsx):** Added `docVisible && !overlayOpen` to `allowPlay` alongside `IntersectionObserver` (`rootMargin: '100px 0px'`).

## 2. Verification Metrics (Baseline vs Post-Refinement)

| Probe Check | Pre-Refinement Baseline | Post-Refinement Verified |
| :--- | :--- | :--- |
| Videos playing when `ContactModal` is open | `hero-desktop-720p.mp4` (`paused: false`) | `hero-desktop-720p.mp4` (`paused: true`), `cultural-night` (`paused: true`) |
| Videos playing at Page Footer bottom | Both paused (`paused: true`) | Both paused (`paused: true`) |
| Explicit user pause preserved after Modal open/close | N/A (`HeroMedia` lacked `userPaused`) | `heroPaused: true`, `heroBtnPressed: 'true'`, `marqueePressed: 'true'`, `showcasePressed: 'true'` |
| `*.mp4` blocked fallback (`Fetch` failure simulation) | Poster fallback (`naturalWidth > 0`) | `heroPosterComplete: true`, `heroVideoRemovedOrPaused: true` |
| Max concurrent videos loaded/playing initially | `1` Hero `720p` (`2.31 MB`); `0` showcase videos at load | `1` Hero `720p`; `0` 4K originals requested; max `2` concurrent playing in Showcase reel when visible |
