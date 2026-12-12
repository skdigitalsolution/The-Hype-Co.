# 07 — Technical SEO, Metadata & Pre-Release Gating

## 1. Environment & Domain Validation Safeguards
Because THE HYPE CO. has not yet approved a confirmed public domain or authorized public launch, `vite.config.ts` (`seoHtmlTransformPlugin`) and `src/config/seo.ts` enforce strict pre-release safety:
- `resolveConfirmedSiteUrl` / `validatePublicSiteOrigin` accept only valid `https:` origins and reject `localhost`, `127.0.0.1`, `::1`, `0.0.0.0`, `two26.studio`, `www.two26.studio`, `example.com`, `example.org`, `your-domain.com`, and `.local`.
- With `.env.example` defaults (`VITE_SITE_URL=` empty, `VITE_ENABLE_INDEXING=false`):
  - `<meta name="robots" content="noindex, nofollow" />` is rendered cleanly.
  - Zero fabricated `<link rel="canonical">`, `og:url`, or JSON-LD URLs are emitted (`hasCanonicalInNoDomainMode: false`, `hasJsonLdInNoDomainMode: false` verified in `phase16-qa-report.json`).
  - Once a valid HTTPS `VITE_SITE_URL` is configured at build time, `seoHtmlTransformPlugin` emits `<link rel="canonical">`, `og:url`, `og:image` (`1200x630`), `twitter:image`, and factual JSON-LD (`Organization` + `WebSite` using strictly confirmed client data: `THE HYPE CO.`, `+91 9820605638`, `connectjavedkshaikh@gmail.com`, `Maharashtra, India`). Only when both `VITE_SITE_URL` is valid AND `VITE_ENABLE_INDEXING=true` does `robots` flip to `index, follow`.

## 2. Implemented Title, Description & Open Graph Defaults
- **Homepage Title (`SEO_DEFAULTS.title`):** `The Hype Co. | Events, Exhibitions & Experiences` (`document.title` verified live across Chrome and Edge).
- **Description:** `The Hype Co. provides event management, exhibitions, brand activations and production services, from creative concept to on-ground execution.`
- **Placeholder Route SEO (`useRouteSeo` in `src/layouts/RootLayout.tsx`):** Any unbuilt route (e.g., `/about`) updates `<title>` to `Scheduled Future Page | The Hype Co.` and sets `<meta name="robots" content="noindex, nofollow" />`.

## 3. Preload Hints Verified in `index.html`
- Media-scoped `<link rel="preload" as="image" type="image/webp">` for `hero-desktop-poster.webp` (`(min-width: 768px)`) and `hero-mobile-poster.webp` (`(max-width: 767px)`).
