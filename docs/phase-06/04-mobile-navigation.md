# 04 — Mobile Header & Navigation Drawer

## 1. Visual Structure ([MobileNavigation.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Header/MobileNavigation.tsx), [header.css](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Header/header.css))
Active below `768px` (`<= 767px`, verified cleanly at `767px`, `430px`, `390px`, `375px`, and `320px`):
- **Closed Bar:** Left square rounded `#000000` logo badge + right `.hype-mobile-toggle` (`2.65rem × 2.65rem`, pale `#F9E2E1` fill, `2px solid #FF5400` border, geometric toggle icon morphing smoothly to `×` when open).
- **Open Frosted Blush Overlay:** `.hype-mobile-drawer` (`height: 100dvh`, `rgba(249, 226, 225, 0.94)`, `backdrop-filter: blur(14px)`, safe-area top/bottom insets, `padding-top: calc(5.75rem + env(safe-area-inset-top, 0px))`) keeps `Home` pill clear below the pinned `×` button ([05_drawer_open_390x844.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/mobile/05_drawer_open_390x844.png)).
- **Staggered Stack:** Right-aligned large pills (`Home`, `About`, `Services`, `Work`, large `Let's Talk` `MagneticCTA`) animate via `GSAP` (`0.4s`, `0.055s` stagger, `x: 28, y: 12 -> 0`, `power3.out`), reversing cleanly over `0.18s–0.2s` on close. Footer slot anchors `EVENTS • EXHIBITIONS • EXPERIENCES`, `connectjavedkshaikh@gmail.com`, and `Maharashtra, India`.

## 2. Accessibility & Cleanup Verification
- `aria-expanded`, `aria-controls="mobile-navigation-drawer"`, `aria-hidden`, `role="dialog"`, and `aria-modal="true"` implemented semantically.
- Background `<main>` receives `inert` while drawer is open so keyboard Tab wraps cleanly inside the drawer + close button.
- Pressing `Escape` closes the drawer and restores focus directly to `triggerRef` (`button "Open navigation menu"`).
- Drawer auto-closes and unlocks `'mobile-menu'` scroll lock upon route change, component unmount, OR viewport widening `>= 768px`.
