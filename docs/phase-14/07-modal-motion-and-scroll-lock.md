# Modal motion and scroll lock

A native modal supplies the browser top layer and inert background. The original square logo and close pill remain above the form as its content scrolls. Focus enters on Close. The Tab handler wraps between visible first and last controls. Escape requests the same animated exit as Close.

GSAP rises the orange surface from below in 750 ms and returns it below in 550 ms, using the shared power3.inOut ease. A single owned tween runs at a time. Reversing direction retains the current transform. Reduced motion settles immediately and preserves ownership while the preference changes. The native dialog and lock remain active throughout exit. Internal scrolling uses overscroll containment and the existing Lenis prevention attribute. Scrollbar-gutter reserves the prior desktop layout width.

Contact activation records the page offsets and viewport dimensions before acquiring the lock. On the same route and unchanged viewport, closure restores those offsets before restarting Lenis. A route change follows the shell's navigation scroll handling. A viewport resize or preference change can reflow earlier pinned sections and change the available page offsets while the dialog remains open.
