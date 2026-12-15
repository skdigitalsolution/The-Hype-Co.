> **Subsequent design-lock amendment:** The background-video hero treatment described below has been superseded. The original editorial hero and separate cinematic video frame are restored. See [the amendment](16-global-design-lock-amendment.md) and [current design policy](../GLOBAL-DESIGN-LOCK.md). Measurements below describe the earlier build.

# Homepage background video

Captured the existing production hero before modification. Retained the original headline, SplitText reveal, three animated scope pills and existing HeroMedia. One video is now positioned behind the copy in a stable min-height composition. A 64% black scrim protects cream typography even over bright footage; the header keeps its original cream backing. Pause control sits above the overlapping marquee boundary. Stock footage is disclosed.

HeroMedia still selects one source on mount: mobile primary or desktop lightweight, with matching WebP poster and high fetch priority. No resize-induced video restart or parallel hero videos. Muted, playsInline, loop, rejected-play fallback, offscreen IntersectionObserver, contact/menu overlay pause, document visibility handling and explicit user pause are retained. Reduced motion renders only the static poster. Media errors retain the poster. No original 4K request or external media fetch added.

Before/after local production performance is recorded in verification/performance. Synthetic loopback data is not real-user performance. Dynamic video frame LCP candidates must be interpreted alongside the recorded actual element.
