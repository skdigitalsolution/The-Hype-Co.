# Responsive and accessibility

The FAQ has one H2, one H3 with a native button per question, and stable paired controls and panel IDs. The active header exposes expanded and disabled states while remaining focusable. Collapsed answers are inert. The first answer is available immediately. All buttons accept standard keyboard and touch activation. The decorative artwork, badge and plus/minus marks are hidden from assistive technology. Activation leaves focus on the native question control.

At 767 px and below, title and artwork move to one header row above the accordion. The reply mark is hidden. The controls keep 44 px minimum targets. Wrapping and intrinsic answer height support narrow and enlarged layouts. CSS disables indicator, question-width and opacity motion under the reduced-motion preference. React cancels the active GSAP reveal and restores the final state when the preference changes.

## Native Chrome zoom

Changed the Page zoom setting in an isolated Chrome profile and cleared the viewport emulation override. Device pixel ratio moved from 1 to 1.25, 1.5 and 2 while visual viewport scale stayed at 1. At 100%, 125%, 150% and 200% the measured layout widths were 749, 599, 499 and 374 CSS px. Document width matched at all four levels. The expanded contact answer retained both contact controls, and measured answer scroll height equaled client height. The setting was restored to 100%.

See the [native browser zoom measurements](verification/accessibility/native-zoom.json) and [200% capture](verification/accessibility/native-zoom-200.png).
