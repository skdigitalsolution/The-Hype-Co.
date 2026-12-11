# Preloader and scroll integration

The hero subscribes to Phase 06's existing `hasCompletedPreloader` readiness flag. It mounts with readable default HTML and starts entrance motion after the curtain has finished. A session that already completed the preloader can enter immediately after font readiness. The GSAP context and explicit SplitText revert clean up on unmount and preference changes. Word splitting remains stable when CSS changes line arrangement.

The page uses the application’s existing Lenis instance and route teardown. The hero has no scroll-triggered transforms. The observed reference movement at the section seam belongs to the subsequent marquee. During the production wheel check at 1440 × 900, Lenis was active and the page reached its measured bottom. [Phase 06 integration](../phase-06/07-lenis-and-scrolltrigger-integration.md) · [Scroll frame](verification/animations/06-initial-scroll.png)
