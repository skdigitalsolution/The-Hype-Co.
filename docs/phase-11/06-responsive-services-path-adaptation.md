# 06 — Responsive Services Path Adaptation

## 1. Breakpoint Synchronization (`>= 768px` vs `<= 767.98px`)

Both [services.css](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/services.css) (`@media screen and (max-width: 767.98px)`) and [servicesMotion.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/servicesMotion.ts) (`mobileMediaQuery: '(max-width: 767.98px)'`) share an exact `767.98px` threshold matching the global `Header` (`min-width: 768px`). Earlier testing with integer `767px` left `ServicesSection` on Desktop loops at `767x844` while `Header` rendered the mobile drawer toggle; changing both JS `matchMedia` and CSS to `767.98px` aligned both switches cleanly.

## 2. Viewport Layout Behavior

| Range | Active Path | Node Layout | Safeguards |
| :--- | :--- | :--- | :--- |
| Desktop (`1920px–1025px`) | Loop S-curve (`1600x2450`) | `1fr auto 1fr` inline grid locks emblem dead-center on path | Steep crossings clear left/right words |
| Tablet (`1024px–768px`) | Scaled Loop S-curve (`1600x2450`) | Compact title scale (`clamp(1.35rem, 2.35em, 2.25rem)`) | `12px` capsule font floor enforced |
| Mobile (`<= 767.98px`) | Non-loop S-curve (`400x1760`) | Odd badges sit on left bend (`18.5%`) opening right; even on right bend (`81.5%`) opening left | `width: max-content; max-width: min(64vw, 15.5rem);` prevents narrow squeeze on short titles like `MICE & TRAVEL` |

## 3. Verified 11-Viewport Metrics (`http://localhost:4175/` & `http://localhost:5177/`)

All 11 tested viewports (`1920x1080`, `1440x900`, `1280x800`, `1024x768`, `992x800`, `768x1024`, `767x844`, `430x932`, `390x844`, `375x812`, `320x568`) exhibited zero horizontal clipping and readable capsule typography (`17.49px` @ `1920px`, `13.13px` @ `1440px`, `12px` floor across `1280px–320px`). Notice that on the final mobile capsule update, Node 4 (`MICE & TRAVEL`) capsule measured `239.99px x 24.01px` at `390x844` (`1` line) and `205.04px x 38.41px` at `320x568` (`2` lines).
