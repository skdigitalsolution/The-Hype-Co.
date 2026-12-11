# Animation and media verification

Chrome's DevTools screencast captured the first-entry curtain, word and pill entrance, media fade and settled playback as a [4.5-second MP4](verification/animations/hero-entrance.mp4). The Phase 01 reference audit estimated a 0.6–0.9 s entrance and observed pill labels sliding up from a masked position. No frame-accurate reference timing was established.

The existing preloader ready state and font readiness trigger the animation. Word opacity rises from 0 with an 8 px upward travel, 0.75 s duration and 20 ms stagger. Pills enter at 0.20 s from 0.84 scale and 0 opacity, then labels rise from 100% at 0.24 s. Both pill tweens use 0.45 s duration and 80 ms stagger. The media frame fades in over 0.75 s. All use `power3.out`. The eight-word title settles at approximately 0.89 s. The hero scrolls through the existing Lenis provider without its own scroll choreography.

## Desktop video selection

Both hero encodes were loaded sequentially in Chrome at each width. The matched captures paused at 2.5 s with identical layout and crop. The 1080p encode has crisper crowd and light edges, most noticeable at the 1574 px playback width. At 1440 the 1181 px frame is already narrower than the 720p file's 1280 px raster. The 720p default preserves the visual treatment and reduces the desktop MP4 transfer by 1,856,014 bytes, or 44.5% of the 1080p transfer.

| Encode | Source resolution | Measured local transfer |
| --- | --- | ---: |
| Desktop 720p | 1280 × 720 | 2,314,725 B |
| Desktop 1080p | 1920 × 1080 | 4,170,739 B |

[1920 matched video detail](verification/comparisons/video-1920.png) · [1440 matched video detail](verification/comparisons/video-1440.png)

The desktop and mobile 720p files still use the existing matching WebP posters. Normal viewport loads each requested a single MP4. Cache-disabled Chrome transferred 2,721,251 B on desktop and 2,684,605 B on mobile, including the document and assets. These are local transport measurements.

| Browser check | Result |
| --- | --- |
| Autoplay denial | Simulated by suppressing native autoplay and rejecting non-activated playback. The poster and Play video control remained visible. A real browser input click started playback. |
| MP4 loading error | Chrome network blocking removed the failed video and playback button. The poster remained visible. |
| Reduced motion and interruption | Changing the setting during entrance removed SplitText wrappers and showed settled content with the poster. |
| Same-session refresh and resize | Refresh completed with session readiness. Resize retained the MP4 URL and a single set of eight word wrappers. |
| Mobile menu and scroll | Drawer made main content inert and locked scrolling. Escape released the lock and returned focus to the toggle. |
| Route teardown and scroll restoration | Navigating away removed the hero. Back navigation recreated eight wrappers and restored scroll from 22 px to 22 px. |
| Console and assets | Zero unexpected page errors. The intentional MP4 network block is recorded separately. |

[Chrome measurements and test outcomes](verification/chrome-results.json) · [Reduced-motion screenshot](verification/animations/04-reduced-motion.png) · [Autoplay-denial screenshot](verification/animations/05-autoplay-denied.png) · [Network-error screenshot](verification/animations/06-video-error-poster.png)
