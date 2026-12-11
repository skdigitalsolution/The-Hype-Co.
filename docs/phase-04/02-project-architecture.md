# 02 — Project Architecture & File Map

---

## 1. Directory Structure

```text
the-hype-co/
├── docs/
│   ├── phase-01/            # Preserved: 18 research docs + 61 reference screenshots
│   ├── phase-02/            # Preserved: 4 reports + asset-manifest.json
│   ├── phase-03/            # Preserved: 11 docs/manifests + 10 preview captures
│   └── phase-04/            # Foundation architecture & verification docs + screenshots
├── public/
│   └── assets/              # Preserved: 53 optimized WebP/MP4/brand production files
├── source-assets/           # Preserved: 20 originals, client DOCX files, 30 licence proofs
├── tools/
│   └── media-processing/    # Preserved: isolated Sharp/FFmpeg/FFprobe media scripts
├── src/
│   ├── animations/core/     # gsap.ts (plugin registration), lenis.ts (controller factory)
│   ├── app/                 # App.tsx, router.tsx
│   ├── components/
│   │   ├── common/          # NotFoundFallback.tsx
│   │   └── media/           # AssetVerifyImage.tsx
│   ├── config/              # company.ts, routes.ts, theme.ts
│   ├── data/                # assets.ts, heroMedia.ts, services.ts
│   ├── hooks/               # useReducedMotion.ts, useSmoothScroll.ts
│   ├── layouts/             # RootLayout.tsx
│   ├── pages/home/          # FoundationVerificationPage.tsx (temporary dev shell)
│   ├── providers/           # AppProviders.tsx, SmoothScrollProvider.tsx, smoothScrollContext.ts
│   ├── styles/              # index.css (Tailwind v4), tokens.css, reset.css
│   ├── types/               # company.ts, media.ts, navigation.ts, service.ts
│   ├── utils/               # assetUrl.ts, cn.ts
│   ├── main.tsx             # React 19 StrictMode entry point
│   └── vite-env.d.ts        # Vite client & asset import types
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── .prettierrc / .prettierignore
├── .gitignore
└── README.md
```

---

## 2. Path Alias & TypeScript Configuration
- **`@/` → `src/`** configured identically in [`tsconfig.app.json`](file:///C:/Users/Home/Desktop/the-hype-co/tsconfig.app.json) (`"paths": { "@/*": ["./src/*"] }`) and [`vite.config.ts`](file:///C:/Users/Home/Desktop/the-hype-co/vite.config.ts) (`path.resolve(import.meta.dirname, './src')`).
- Strict TypeScript flags enabled (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`) across split `tsconfig.app.json` (browser) and `tsconfig.node.json` (`vite.config.ts`).
- `vite.config.ts` uses `import.meta.dirname` cleanly with zero Vite 8 native config warnings and splits `vendor-react`, `vendor-gsap`, and `vendor-lenis` chunks cleanly.
