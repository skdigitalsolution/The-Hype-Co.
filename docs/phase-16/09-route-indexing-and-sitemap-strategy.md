# 09 — Route Indexing, `robots.txt` & Sitemap Strategy

## 1. Current Staging & Pre-Release Policy (`public/robots.txt`)
```text
# Staging & pre-release default: disallow public indexing until client launch approval is confirmed.
# Replace this policy and add Sitemap: <https://confirmed-domain/sitemap.xml> only upon production domain release.
User-agent: *
Disallow: /
```
Verified delivered at `http://127.0.0.1:4179/robots.txt` (`HTTP 200`, `text/plain`).

## 2. Route-Level Indexing Behavior
- `/` (Homepage): Controlled dynamically via `VITE_ENABLE_INDEXING` + `resolveConfirmedSiteUrl(VITE_SITE_URL)`. Currently renders `noindex, nofollow` by default.
- Reserved Inner Routes (`/about`, `/services`, `/work`, `/contact`, and dynamic detail slugs): Always receive `robots="noindex, nofollow"` and `<title>Scheduled Future Page | The Hype Co.</title>` via `getRouteSeoMeta(pathname)` until each respective phase is built and approved.

## 3. Launch Activation Plan for Sitemap
- Static `sitemap.xml` is intentionally **not** emitted with placeholder URLs in Phase 16.
- Upon domain confirmation and launch approval:
  1. Generate `public/sitemap.xml` containing `/` (or implemented public routes) using only the approved HTTPS domain.
  2. Update `public/robots.txt` to allow crawling and point `Sitemap: https://<confirmed-domain>/sitemap.xml`.
  3. Set `VITE_SITE_URL=https://<confirmed-domain>` and `VITE_ENABLE_INDEXING=true` in deployment environment variables.
