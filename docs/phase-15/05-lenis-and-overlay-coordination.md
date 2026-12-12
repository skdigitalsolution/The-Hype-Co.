# 05 — Lenis & Overlay Scroll-Lock Coordination

Audit of single-instance Lenis integration ([lenis.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/animations/core/lenis.ts), [SmoothScrollProvider.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/SmoothScrollProvider.tsx)) and owner-keyed overlay locking ([InteractionProvider.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/providers/InteractionProvider.tsx)).

## 1. Lenis Configuration Verified

- Single instance synchronized onto `gsap.ticker` (`autoRaf: false`, `gsap.ticker.lagSmoothing(0)`), updating `ScrollTrigger.update()` on `'scroll'`.
- Parameters: `duration: 1.1`, `smoothWheel: true`, `syncTouch: false` (native touch scroll preserved), `anchors: true`, exponential ease `smoothOutExpo`.
- Under `prefers-reduced-motion: reduce`, `SmoothScrollProvider` cleanly skips Lenis creation (`isEnabled: false`), falling back directly to native browser scrolling.

## 2. Ref-Counted Lock Owners (`locksRef: Set<string>`)

| Owner Key | Acquired By | Hand-Off Behavior |
| :--- | :--- | :--- |
| `'preloader'` | `Preloader.tsx` | Unlocked upon first-visit curtain exit (`completePreloader`); skipped on session reload. |
| `'mobile-menu'` | `MobileNavigation.tsx` | Auto-clears on drawer close, route navigation, unmount, or viewport resize `>= 768px`. |
| `'contact-modal'` | `InteractionProvider.tsx` (`triggerContactAction`) | Acquired **before** closing `'mobile-menu'`, preserving uninterrupted `hype-scroll-locked` state when transitioning Mobile Drawer → Contact Modal (`scrollBefore: 3000 === scrollAfter: 3000`). |

## 3. Verified Stress Behavior

- Mid-pinned About modal open (`scrollY: 1721` → open → close): `scrollAfter: 1721` (`0 px` shift).
- Mobile Nav → Modal handoff (`390×844` at `scrollY: 3000`): lock held continuously (`lockMaintained: true`), closing modal restored focus accurately to `.hype-header-zone hype-mobile-toggle` and exact scroll `3000`.
- Reduced-motion preference toggled dynamically while Contact Modal stayed open: `'contact-modal'` scroll lock stayed intact (`lockDuringPrefSwitch: true`), surface settled at `yPercent: 0`, and close/restore still functioned properly.
