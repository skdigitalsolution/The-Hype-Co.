# Responsive and accessibility

The layout uses a viewport-filling dialog with an independently scrolling interior. The sticky toolbar includes safe-area padding. Desktop shows display copy and the enquiry form beside one another. Mobile moves the form below the heading and uses one field per row on narrow screens. The 44 px close and action targets and focus rings stay available during internal scrolling.

The dialog title identifies the native modal. The top layer keeps background controls out of focus. The first invalid input receives focus, with the error read through an associated description. The prepared status and clipboard feedback use live status text. Physical phones, their on-screen keyboards and an actual screen reader require separate device coverage.

## Native Chrome zoom

Chrome's Page zoom control was changed in an isolated browser profile with device-metrics emulation cleared. Device pixel ratio confirmed 1, 1.25, 1.5 and 2. Visual viewport scale stayed at 1. At all four levels the footer and dialog had matching client and scroll widths, the sticky Close control stayed visible and focusing the prepare action brought it fully into view. A separate 200% root text override at 320 CSS px also preserved its reachability.

See the [zoom measurements](verification/accessibility/native-zoom.json), [200% Page zoom](verification/accessibility/native-zoom-200.png) and [enlarged text](verification/accessibility/320x568-enlarged.png).
