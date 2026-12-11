# 03 — Dependency Inventory

**Source of Truth:** [`package.json`](file:///C:/Users/Home/Desktop/the-hype-co/package.json) and `package-lock.json` (`179` installed packages, zero peer conflicts).

---

## 1. Runtime Dependencies

| Package | Installed Version | Purpose | Justification |
| :--- | :--- | :--- | :--- |
| `react` | `19.3.1` | UI runtime | Core modern React library |
| `react-dom` | `19.3.1` | DOM renderer | Paired with `react@19.3.1` |
| `react-router` | `8.5.4` | Client-side routing (`createBrowserRouter`, `RouterProvider`, `Outlet`, `Link`) | Unified React Router v8 package supporting future lazy routes |
| `gsap` | `3.15.1` | Core animation engine (`ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `MotionPathPlugin`, `CustomEase`, `CustomBounce`) | All 6 reference-equivalent plugins officially bundled & typed in `gsap@3.15.1` |
| `@gsap/react` | `2.1.2` | Official `useGSAP` React lifecycle hook | Automatic GSAP context cleanup & StrictMode safety |
| `lenis` | `1.3.30` | Smooth wheel/inertia scrolling | Matches Two26 Studio's smooth-scroll physics (`html` + `gsap.ticker` ready) |

## 2. Development Dependencies

| Package | Installed Version | Purpose |
| :--- | :--- | :--- |
| `vite` | `8.4.2` | Build tool & dev server |
| `@vitejs/plugin-react` | `6.3.1` | React JSX transform & Fast Refresh |
| `tailwindcss` | `4.3.5` | Utility-first CSS framework |
| `@tailwindcss/vite` | `4.3.5` | Official Tailwind v4 Vite plugin (`@import 'tailwindcss';` + `@theme`) |
| `typescript` | `5.9.3` | Strict TypeScript compiler (selected `<6.1.0` to stay 100% peer-compatible with `typescript-eslint@8.75.0`) |
| `@types/react` / `@types/react-dom` / `@types/node` | `19.3.3` / `19.3.0` / latest | Type definitions for React 19 & Node config |
| `eslint` / `@eslint/js` / `typescript-eslint` / `globals` | `10.16.0` / `10.0.1` / `8.75.0` / `17.15.0` | Flat-config linting |
| `eslint-plugin-react-hooks` / `eslint-plugin-react-refresh` | `7.1.1` / `0.5.8` | React hooks & Fast Refresh rules |
| `prettier` / `eslint-config-prettier` | `3.10.2` / `10.2.0` | Consistent formatting without lint conflicts |

## 3. Excluded Libraries (Intentional Omissions)
- **Omitted:** `jQuery`, `Bootstrap`, `MUI`, `Chakra UI`, `Ant Design`, `Three.js`, `React Three Fiber`, `Framer Motion`, multiple scroll libraries, and `lottie-web` (GSAP-driven SVGs replace Lottie unless custom JSON animations are later authored).
