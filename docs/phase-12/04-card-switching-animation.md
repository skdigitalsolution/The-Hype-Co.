# Card switching animation

Forward lifts the outgoing card by 140% of its height with a 1.5° flight rotation. The remaining cards fan toward their new positions as the first card rises. At 375 ms the outgoing card changes to the rear layer and descends into the stack. Previous lifts the rear card before changing its layer and lowering it into the front position. The full transition is 750 ms. The lift accelerates with power2.in, the descent and fan use power3.out, and the fan moves together.

A single context guards each transition. Wraparound uses modulo ordering. Cleanup restores the CSS-driven fan after each change, when the motion preference changes and when the section unmounts. Resting geometry remains responsive during a flight. The section uses the existing GSAP registration and shared scrolling. It adds zero ScrollTriggers.

## Reference timing

Chrome sampled the reference's outgoing card at about −639 px (1440 px viewport) and −555 px (390 px viewport) near the apex. The sampled opacity and scale stayed at one. The outgoing card passed behind the fan around the apex and returned from above. The window with transitional transforms extended about 0.72–0.75 s in two recordings. Frame cadence varied, so those times are approximate. The easing names and the precise choreography above describe the independent implementation.

See the [reference samples](verification/animations/reference-motion.json) and [implementation samples](verification/animations/implementation-motion.json).
