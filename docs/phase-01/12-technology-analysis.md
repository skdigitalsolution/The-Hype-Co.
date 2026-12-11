# 12 — Reference Website Technology Analysis & Stack Evaluation

---

## 1. Confirmed vs. Inferred Reference Technologies

### 1.1 Confirmed Technologies (Observed Directly in DOM, Headers & Globals)
| Layer | Confirmed Technology | Evidence |
| :--- | :--- | :--- |
| **Platform / CMS** | **Webflow** | `<meta name="generator" content="Webflow">`, `data-wf-site="6aaad679fdb9d914f7f52049"`, `cdn.prod.website-files.com` |
| **Edge / CDN** | **Cloudflare** | Response headers `server: cloudflare`, `cf-cache-status: HIT`, `cf-ray` |
| **Core JS Runtime** | **jQuery `v3.5.1`** + Webflow runtime chunks | `jquery-3.5.1.min.dc5e7f18c8.js`, `webflow.schunk.*.js` |
| **Animation Core** | **GSAP `v3.15.0`** | `window.gsap` (`v3.15.0`), `<script>` CDN tags |
| **GSAP Plugins** | `SplitText`, `ScrollTrigger`, `DrawSVGPlugin`, `MotionPathPlugin`, `CustomEase`, `CustomBounce` | Confirmed loaded in DOM scripts |
| **Smooth Scrolling** | **Lenis `v1.1.20`** | `jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js` + `html,body{position:fixed}` |
| **Vector Icon Motion** | **Lottie (`renderer="svg"`)** | 7 `data-animation-type="lottie"` `.json` files in Services |
| **Video Playback** | Native `<video>` (`MP4` + `WebM`) + **Vimeo Player** (`player.vimeo.com` background iframes) | Confirmed on `/` and `/work/heygluco` |
| **3D / WebGL** | **None (`0` `<canvas>` elements)** | Verified via DOM inspection |
| **SPA Page Transition** | **None (Standard MPA)** | Full navigation loads trigger fixed `#f9e2e1` Preloader |

### 1.2 Inferred Technical Behaviours
- CSS `--vh` JS polyfill (`style="--vh: ..."` on `<html>`) for consistent mobile viewport height calculation.
- `gsap.matchMedia()` (or viewport width guards) likely used to adjust/disable heavy desktop hover & pinning mechanics on touch screens (to be confirmed on mobile pass).
- Native `loading="lazy"` on Lottie and below-the-fold media.

---

## 2. Evaluation of Proposed Stack for The Hype Co.

Proposed stack from project brief:
`React` + `Vite` + `TypeScript` + `Tailwind CSS` + `GSAP` + `GSAP ScrollTrigger` + `Lenis` + `React Router` + (`Framer Motion`, only if necessary)

| Package / Layer | Verdict | Justification |
| :--- | :--- | :--- |
| **React + Vite + TypeScript** | **APPROPRIATE (Core)** | Lightweight, fast SPA build, type-safe component/CMS data architecture for 8 services + portfolio projects. |
| **React Router** | **APPROPRIATE (Core)** | Clean multi-route support (`/`, `/about`, `/services`, `/services/:slug`, `/work`, `/work/:slug`, `/contact`) plus seamless SPA curtain route transitions matching Two26's preloader aesthetic. |
| **Tailwind CSS** | **APPROPRIATE (Core)** | Efficient utility styling paired cleanly with custom CSS root variables (`--size-font` fluid scaling + color/font tokens) in `index.css`. |
| **GSAP + ScrollTrigger** | **MANDATORY (Core)** | Directly powers the core Two26 Studio motion language: pinned reveals, scrubbed S-curve SVG strokes (`strokeDashoffset` / `DrawSVG` equivalent), 3D card scroll un-tilting, horizontal marquees, magnetic CTAs, and staggered timelines. *(Note: `SplitText` and `DrawSVGPlugin` became 100% free in GSAP 3.13+; or standard SVG `strokeDasharray`/`strokeDashoffset` + lightweight word/char split helper work identically with zero licence cost.)* |
| **Lenis** | **MANDATORY (Core)** | Directly matches Two26 Studio's inertia smooth scrolling (`lenis` synced to `gsap.ticker` + `ScrollTrigger.update`). |
| **Framer Motion** | **OMIT (Unnecessary)** | Using GSAP for all scroll, hover, timeline, and route curtain transitions avoids dual animation runtimes, keeps bundle size smaller, and prevents scroll/transform conflicts with Lenis + ScrollTrigger. |
| **Three.js / WebGL** | **OMIT (Forbidden unless needed)** | Two26 Studio uses **zero** WebGL/Canvas (`0` `<canvas>` elements). Standard DOM, SVG, CSS 3D transforms, and `<video>` achieve 100% visual fidelity with far faster load times. |
| **Lottie (`lottie-react` / `lottie-web`)** | **OPTIONAL (Defer/Skip unless custom JSONs authored)** | Two26 uses Lottie for its 7 playful hand-drawn badges; for The Hype Co., crisp animated inline SVGs controlled by GSAP achieve identical polish with smaller payload and zero third-party Lottie dependency. |

### Smallest Recommended Production Stack
`React` + `Vite` + `TypeScript` + `Tailwind CSS` + `React Router` + `GSAP` (with `ScrollTrigger`) + `Lenis`.
