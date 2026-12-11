# 04 — Routing Foundation

**Implementation:** [`src/app/router.tsx`](file:///C:/Users/Home/Desktop/the-hype-co/src/app/router.tsx) & [`src/config/routes.ts`](file:///C:/Users/Home/Desktop/the-hype-co/src/config/routes.ts)

---

## 1. Current Active Phase 04 Routes
- `/` — `FoundationVerificationPage` wrapped inside `RootLayout` (temporary verification interface; easy to swap out when Homepage Phase begins).
- `*` — `NotFoundFallback` (`Route Not Yet Implemented` notice with accessible return link to `/`).

## 2. Planned Future Route Architecture (Not Implemented in Phase 04)

| Route | Planned Page | Future Lazy Loading Strategy |
| :--- | :--- | :--- |
| `/` | Home | Route entry chunk |
| `/about` | About Us | React Router `lazy` route module |
| `/services` | Services Overview | React Router `lazy` route module |
| `/services/:slug` | Individual Service Detail (`8` slugs) | Shared dynamic lazy template mapped to `SERVICE_CATEGORIES` |
| `/work` | Our Work *(blocked pending genuine client assets)* | React Router `lazy` route module |
| `/work/:slug` | Project Case Study Detail | Shared dynamic lazy template |
| `/contact` | Contact Us *(paired with future Contact Overlay)* | React Router `lazy` route module |

## 3. Lifecycle & Transition Readiness
- `RootLayout` resets scroll position on `pathname` transitions and runs `cleanupAllScrollTriggers()` on unmount/route change so no orphaned GSAP `ScrollTrigger` instances leak across navigation.
- Future page-transition curtain overlays will mount inside `RootLayout` alongside `SmoothScrollProvider`.
