# Homepage regression verification

Targeted Chrome regression checks exercised the previous sections with the footer and shared contact action installed. The run used a local Vite development instance with file watching disabled to keep the isolated Chrome profile and verification artifact writes out of dev-server reloads.

| Feature | Observation |
| --- | --- |
| Preloader | First entry displayed the overlay. A reload in the same session skipped it. |
| Desktop navigation | The Work hover stroke advanced. The magnetic CTA changed its tracked transform. |
| Hero | Eight split words and three service pills rendered. The desktop video played with its 1,280 px poster. |
| Hero / Showcase fallback | Intentional URL blocking exposed loaded 1,280 px and 720 px posters. |
| Curved marquee | The text offset advanced and remained fixed while paused. |
| About | The pin was present. Forward and reverse progress measured 0 → 0.50 → 1 → 0.20 → 0. |
| Showcase | The track moved, tile scales varied by proximity, a perspective matrix appeared, and the brush stroke changed on hover. The visible video played and paused after leaving the section. |
| Services | All eight badge opacities reached one and returned to zero in reverse. SVG paths measured 9,819.133 user units on desktop and 3,091.508 on mobile. |
| Execution and FAQ | The stack cycled 0 → 1 → 2 → 3 → 4 → 0. The FAQ switched to the fifth answer with one expanded control. |
| Reduced motion | The dialog retained its contact lock when the preference changed. Earlier video and animated marquee controls were omitted in reduced motion. |
| Route lifecycle | Nine unique homepage ScrollTriggers, zero on the placeholder route, and nine unique after returning. |

See the [regression data](verification/interactions/regression.json). The regression pass covered representative interactions and was separate from the clean network run. Actual assistive technology, mobile hardware and exhaustive breakpoint animation parity remain outstanding.
