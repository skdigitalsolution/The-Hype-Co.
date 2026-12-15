# Home hero labels and entrance

The existing orange editorial headline, blush background, three black tilted pills and separate cinematic video frame remain. A ref on the existing copy composition and data anchors on its three phrase spans provide a stable coordinate system. Events follows create events, Exhibitions follows the first phrase, Experiences follows We create hype. Desktop label position is derived from those fragments rather than bottom offsets and translateY percentages. Below 992px the existing deliberate wrapping pill arrangement remains, now safe for enlarged text.

useFloatingLabels separates outer placement from the inner Pill's rotation, scale and label reveal. Layout offsets ignore animated transforms, measurements are batched after fonts/resize rather than every frame, and horizontal placement is bounded to the composition. SplitText can create empty deep-slice clones: only a nonempty measurable anchor is accepted. Container/label observers, resize/media/font listeners and pending frame are cleaned up.

The heading now uses installed SplitText's supported mask:words with its original entrance duration/ease and stagger. It is not a scroll animation. Existing preloader readiness, pill shell/text entrances and media fade remain. Reduced motion leaves the original readable headline and labels without split motion. The stock disclosure has a local stacking level above the video; video sources/playback architecture did not change.

A font/geometry readiness attribute prevents unpositioned labels from painting at the default origin before their first measurement. Once positioned, normal/reduced-motion labels are visible. This fixes an observed CLS regression without using clipping.
