# THE HYPE CO. — Website Project

Frontend foundation for **THE HYPE CO.** (_Events • Exhibitions • Experiences_), Maharashtra, India.

## Tech Stack (Phase 04 Foundation)

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router 8
- **Animation & Smooth Scroll:** GSAP 3.15 (`ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `MotionPathPlugin`, `CustomEase`, `CustomBounce`, `@gsap/react`) + Lenis 1.3
- **Quality:** ESLint 10 + Prettier 3

## Project Structure

- `docs/` — Phase-by-phase research, media audits, and architecture documentation (`phase-01` through `phase-04`)
- `public/assets/` — Optimized production WebP images, H.264 MP4 clips, WebP posters, and brand lockups
- `source-assets/` — Preserved original client documents, logo, unoptimized media, and licence proof screenshots (never bundled)
- `tools/media-processing/` — Isolated media optimization scripts (`sharp`, `ffmpeg`, `ffprobe`)
- `src/` — Application source (`app/`, `animations/`, `components/`, `config/`, `data/`, `hooks/`, `layouts/`, `providers/`, `styles/`, `types/`, `utils/`)

## Scripts

```bash
npm run dev           # Start Vite development server
npm run typecheck     # Run TypeScript compiler checks (tsc -b)
npm run lint          # Run ESLint across src/ and config files
npm run format        # Format codebase with Prettier
npm run format:check  # Verify formatting without modifying files
npm run build         # Type-check and create production bundle in dist/
npm run preview       # Preview the production dist/ bundle locally
```
