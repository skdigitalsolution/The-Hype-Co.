# Card design and stack geometry

An inset orange stage holds five warm cream cards with black ink and thin orange seams. The display heading and principle titles use Barlow Condensed 800. Supporting copy uses DM Sans. Original SVG artwork uses peach, orange and black geometry. The desktop card targets 59.4% of stage width up to 70 rem and a 1.84:1 aspect ratio. Content may increase the height. Tablet uses 77% width. Mobile uses up to 80% width (capped at 29 rem) and a 0.76:1 aspect ratio. Card corners use a 1 rem radius on desktop/tablet and 0.65 rem on mobile. The stage reserves nearly one viewport in height and grows when its contents require it.

| Slot | X (% card) | Y (% card) | Rotation | Scale | Z |
| --- | ---: | ---: | ---: | ---: | ---: |
| Front | 0 | 0 | 0° | 1 | 5 |
| Two | 0 | 0 | 7° | 1 | 4 |
| Three | -0.75 | 0.5 | -5.5° | 0.99 | 3 |
| Four | 1 | 0 | 4° | 0.98 | 2 |
| Back | -1 | 0 | -8° | 0.97 | 1 |

Transforms originate at the center. Tablet multiplies horizontal spread and resting rotation by 0.75. Mobile multiplies them by 0.65. These are implementation values.

