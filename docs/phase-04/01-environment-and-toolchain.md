# 01 — Environment & Toolchain

**Project Workspace:** `C:\Users\Home\Desktop\the-hype-co` (Nested folder: None; old `Hype-Co` directory untouched)  
**Phase:** Phase 04 — Frontend Project Foundation, Architecture & Development Environment

---

## 1. Verified System & Runtime Environment

| Component | Verified Value / Status |
| :--- | :--- |
| **Operating System** | `Microsoft Windows NT 10.0.19045.0` (Windows 10/11 x64) |
| **Node.js** | `v26.13.0` |
| **npm** | `12.2.1` |
| **Git** | `git version 2.56.0.windows.4` (No `.git` repository initialized yet) |
| **Frontend `package.json`** | `C:\Users\Home\Desktop\the-hype-co\package.json` (`private: true`, `type: module`) |
| **Isolated Media Tooling** | `C:\Users\Home\Desktop\the-hype-co\tools\media-processing\package.json` (kept strictly isolated; never bundled into `dist/`) |
| **Dev Ports Checked** | `5173` (Vite dev), `4173` (Vite preview), `3000`, `5174`, `8080` — all free before startup |

---

## 2. Configured npm Scripts

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `dev` | `vite` | Start Vite 8 dev server with HMR |
| `build` | `tsc -b && vite build` | Run TypeScript project references build then bundle client into `dist/` |
| `preview` | `vite preview` | Serve `dist/` locally for production verification |
| `typecheck` | `tsc -b --pretty false` | Strict TypeScript check across `tsconfig.app.json` and `tsconfig.node.json` |
| `lint` | `eslint .` | ESLint 10 flat-config check across `**/*.{ts,tsx}` |
| `format` | `prettier --write .` | Format project files consistently |
| `format:check` | `prettier --check .` | Verify Prettier formatting in CI/pre-release gates |

---

## 3. Repository & `.gitignore` Hygiene
- Excluded from future commits via [`.gitignore`](file:///C:/Users/Home/Desktop/the-hype-co/.gitignore):
  - Root `node_modules/` and `tools/media-processing/node_modules/`
  - `dist/`, `.vite/`, `.npm-cache/`, `*.local`
  - `.env` / `.env.*` (except `.env.example`)
  - `tools/media-processing/video_results.json`, logs, OS files (`Thumbs.db`, `desktop.ini`, `.DS_Store`)
  - Large source binaries & private client assets (`source-assets/media-originals/`, `source-assets/license-proofs/`, `source-assets/*.docx`) so the ~385 MiB original archive and private documents are never pushed accidentally to a public remote.
- No automatic `git init`, `git commit`, or `git push` executed during Phase 04.
