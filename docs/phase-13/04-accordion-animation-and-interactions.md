# Accordion animation and interactions

The stable active ID initializes to Services. A different selection swaps the active answer immediately for assistive technology, while the prior and next bubbles collapse and expand visually. Selecting the already-open question leaves it open, matching the reference.

GSAP animates a grid track between 0fr and 1fr for 450 ms with the shared power2.out easing. This keeps height tied to content during wrapping and viewport changes. Each panel kills its own previous tween and starts from the current inline fraction when interrupted. The inline value is removed on completion. Answer opacity is a 240 ms CSS transition. Question width animates for 450 ms and the indicator stem for 200 ms. Reduced motion uses the final CSS state immediately.

FAQ adds no scroll controller or ScrollTrigger instance. Lenis retains its normal document-size observation. One FAQ list ResizeObserver schedules a shared ScrollTrigger refresh when layout has remained unchanged for 200 ms. The observer and timer are disposed on unmount. No question activation requests an automatic page scroll.

The final answer contains a phone link from company configuration and an Email us button using the shared temporary contact action. The reference has no dedicated FAQ contact CTA. Contact stays inside the relevant answer.
