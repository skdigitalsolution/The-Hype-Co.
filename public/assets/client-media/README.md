# Client Word Document Media Archive Index

This folder provides a structured, page-wise and category-wise index of visual assets extracted or linked from THE HYPE CO. client Word documents (`source-assets/THE HYPE CO..docx` and `source-assets/The_Hype_Co_Stock_Visual_Asset_Guide (1).docx`).

## Storage Policy (Anti-Bloat Architecture)

- Production media binaries live once in their canonical web-optimized paths (`/assets/brand/*`, `/assets/images/*`, `/assets/videos/*`, `/assets/posters/*`) and are imported exclusively via `src/data/assets.ts`.
- Duplicating multi-megabyte MP4 streams or responsive WebP sets across category folders inside `public/` is intentionally avoided because `vite build` copies every file under `public/` directly into `dist/`.
- Instead, each route folder and future service/work bucket (`05-weddings` through `08-pr-media`, and `work/*`) maps cleanly via `client-media-index.json` and `CLIENT_DOCUMENT_MEDIA_INVENTORY` in `src/data/assets.ts`.
- All unbuilt service detail routes (`SRV-05..08`) and portfolio route (`/work`) remain unactivated until explicitly authorized.
