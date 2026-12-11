# 02 — Desktop & Tablet Navigation

## 1. Structure & Proportions ([DesktopNavigation.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/layout/Header/DesktopNavigation.tsx))
Mirrors Two26 Studio's fixed three-column desktop header (`>= 768px`) inside `.hype-header` (`position: fixed; inset: 0 0 auto; z-index: 900`, height `4.65em` / `min-height: 4.5rem`, `.hype-container-wide` horizontal gutters):
- **Left Zone (`1fr`):** Cream pill links (`Home`, `About`, `Services`, `Work`) configured cleanly in [navigation.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/config/navigation.ts).
- **Center Zone (`auto`):** Clickable logo lockup linked to `/` ([02_header_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/desktop/02_header_1440x900.png)).
- **Right Zone (`1fr`):** Confirmed regional availability text (`EVENTS • EXHIBITIONS` / `Maharashtra, India` visible at `>= 992px`) paired with `<MagneticCTA label="Let's Talk" />`.

## 2. Original Square Logo Treatment & Limitation
Using verified production asset [the-hype-co-logo-400w.webp](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/brand/optimized/the-hype-co-logo-400w.webp) (`1:1`, `#000000` opaque background):
- Framed unmodified inside `.hype-header-logo-badge` (`width/height: clamp(2.85rem, 3.25em, 3.75rem)`, `border-radius: 0.75rem`, `#000000` canvas, subtle orange hairline accent).
- **Documented Limitation:** While cleanly aligned and legible without cropping or color distortion, a 1:1 square black tile carries heavier visual footprint than Two26's horizontal wordmark SVG (`127×28px`). Obtaining a client-supplied transparent/horizontal logo lockup remains recommended before final production sign-off.

## 3. Temporary Route & Responsive Tablet Behaviour
- Unbuilt future destinations (`/about`, `/services`, `/work`) route honestly to updated [NotFoundFallback.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/common/NotFoundFallback.tsx) inside persistent `RootLayout`, demonstrating persistent header navigation and native Back/Forward history without broken pages or invented marketing content.
- At `768px–991px` ([02_header_768x1024.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-06/verification/tablet/02_header_768x1024.png)), hiding the secondary right micro-caption keeps 4 cream nav pills, center logo, and `Let's Talk` comfortably separated (`0` overlap). Below `768px` (`<= 767px`), header switches cleanly to mobile bar (`Logo` left + square toggle button right).
