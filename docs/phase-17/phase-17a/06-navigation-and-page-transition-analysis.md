# Navigation and page transitions

Tested actual links from 450px down each source. Recordings in [animations](references/animations/) correspond to same-name traces in [measurements](references/measurements/).

|Action|Observed result|
|---|---|
|[Home to About](references/animations/home-about.mp4)|Header About link loads /about. Document time origin changes, destination wrapper resolves at zero|
|[About to Home](references/animations/about-home.mp4)|Logo loads / with a new time origin and zero offset|
|[About to Work](references/animations/about-work.mp4)|Work link loads /work with a new time origin and zero offset. No Work development involved|
|[Desktop contact](references/animations/1440-fresh-contact.mp4)|Header CTA covers About with orange invitation, contacts and illustration. Close returns to the same document|
|[Mobile contact](references/animations/390-fresh-contact.mp4)|Menu opens first, then contact. Stacked content and close control replace the drawer without a route change|

Document changes indicate full navigation. Header placement is consistent across loads. The recordings cannot establish uninterrupted persistent DOM, a universal outgoing wipe or a full loader replay on every click. A loader node appeared in some route samples. The complete drawing is clearest on direct reload. Phase 01’s replay description should not become a new SPA requirement. History restoration after browser Back and Forward remains unverified.

**Future Hype Co. flow.** Keep the shared React shell and sessionStorage key the-hype-co-preloader-seen. On a new session wait for hasCompletedPreloader. On an in-session visit start only local entrance once mounted and fonts ready. Respect reduced motion, allow normal links and avoid an exit delay. Leave scroll reset with RootLayout, test hash targets after lazy content exists and avoid redundant resets. Move focus to main for keyboard navigation when appropriate. On exit revert only About effects. Preserve dialog focus, scroll lock and no-history behaviour. The shared form and direct contact actions intentionally differ from the reference link panel.
