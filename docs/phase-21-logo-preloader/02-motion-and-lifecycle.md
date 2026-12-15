# HYPE — FROM MOTION TO IDENTITY

The existing Preloader owns one GSAP timeline. DrawSVG supplies the supporting stroke draw; source raster masks and transforms form the identity. No animation library was added. MotionPath and Flip were unnecessary for this measured translation and scale.

| Timeline seconds | Motion |
| --- | --- |
| 0–0.35 | Three purposeful orange curves converge on blush |
| 0.35–0.80 | Masked source circle/H assembly |
| 0.80–1.25 | Exact emblem settles into source-proportioned lockup; wordmark mask reveals |
| 1.25–1.65 | Original tagline reveals; brief signature hold |
| 1.65–2.10 | Wordmark/tagline recede; emblem moves to measured Header image bounds |
| 2.10–2.60 | Blush curtain wipes upward; emblem holds at Header target |

The actual Header image remains measurable at opacity zero. Docking derives center translation and independent scales from rendered target bounds and subpixel computed actor dimensions. ResizeObserver and a coalesced resize frame retarget the remaining flight, including breakpoint changes. At completion the actor disappears and actual Header image becomes visible in the same state update. No fixed desktop coordinates are used.

The existing provider, RootLayout, session key and Hero readiness contract remain intact. Hero text and pills begin their existing entrance when the preloader completes at the end of the wipe. Existing poster/content sit behind the curtain, avoiding an empty screen. Internal navigation and completed-session reload do not replay or request animation layers.

Fonts, the five logo images and optional Home poster are awaited with a 900ms ceiling, alongside the initial energy stage. Image failure exits safely. Normal hard deadline is 4.5 seconds; reduced-motion deadline is 1.4 seconds. Reduced motion uses a static signature and short opacity exit, without draw, flight or wipe. Hidden documents complete gracefully. Missing target fades the actor and completes the curtain exit. Storage errors use the existing caught-storage policy.

The preloader acquires/releases only its existing owner-keyed lock. Provider-driven Lenis pause/resume, inert content, ContactModal and mobile-menu ownership remain unchanged. Cleanup kills owned timelines/tweens, disconnects the observer, cancels the frame/timers and removes listeners and the Header visibility flag. Async readiness callbacks are guarded after cancellation.
