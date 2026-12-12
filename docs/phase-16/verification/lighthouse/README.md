# Lighthouse CLI Availability Note

Standalone `lighthouse` CLI is not installed locally in this environment (`npx --no-install lighthouse --version` returned no binary).

Instead of fabricating Lighthouse JSON scores, isolated headless Chrome `PerformanceObserver` measurements (`5x` desktop `1440x900` + `5x` mobile `390x844` with browser cache disabled) were captured and logged in [clean-performance-5x5.json](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-16/verification/performance/clean-performance-5x5.json) and documented in [05-clean-performance-and-lcp-verification.md](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-16/05-clean-performance-and-lcp-verification.md).

Run Chrome DevTools Lighthouse on the deployed staging URL after hosting is provisioned to capture network-throttled Performance, SEO, Accessibility, and Best Practices scores.
