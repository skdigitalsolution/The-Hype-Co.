# Accessibility and performance

The hero uses one semantic H1 and a labelled list of service categories. Pills are static text. The video is silent and decorative, with a keyboard-accessible pause and play button. Existing global focus treatment applies. Reduced-motion Chrome verification returned zero split wrappers and no video element.

Cache-disabled Chrome production runs transferred about 2.72 MB on desktop and 2.68 MB on mobile including the selected video. Subtracting the video request leaves approximately 406 kB and 377 kB respectively, including document, JavaScript, CSS, fonts, logo and poster. These figures are local DevTools encoded network bytes, including response overhead. They describe the measured page load, rather than the on-disk production asset library of 51,471,497 bytes.

The detailed network log records Barlow Condensed 800, DM Sans 400 and 500, the 400 px logo, one corresponding poster and one MP4 per normal load. The MP4 request begins after readiness. [Chrome results](verification/chrome-results.json)
