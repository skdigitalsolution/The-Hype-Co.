# Responsive and accessibility verification

Chrome and Edge each completed all fifteen established viewports: 1920×1080, 1440×900, 1280×800, 1024×768, 992×800, 991×800, 768×1024, 767×844, 480×844, 479×844, 430×932, 390×844, 375×812, 320×568 and 568×320. Hero screenshots exist for every size, with section captures at desktop/mobile. Visual review covered headline wrapping, label placement, photographic crop, section rhythm and Header clearance alongside numerical checks.

Responsive issues detected: Chrome 0, Edge 0. Pill bounds issues: Chrome 0, Edge 0. All sections were visited; no broken loaded image, multiple active videos or extra Footer was detected. The page has one H1.

Keyboard/touch category toggles, labelled controls, ContactModal focus/draft behavior and reduced-motion static content passed. No exposed unnamed button/image was found in the accessibility tree. These targeted checks do not constitute a full WCAG or live-screen-reader audit. Physical phones/tablets, Safari and Firefox were unavailable. Native-zoom attempt/results are separately recorded in verification/regressions/native-zoom.json and are not substituted with device emulation.

Native Chrome page zoom passed at 125%, 150% and 200%. Actual DPR values were 1.25, 1.5 and 2, with CSS viewport widths changing from 764px at 100% to 611px, 509px and 382px respectively. No horizontal overflow was detected. Screenshots are saved as native-zoom-1.25.png, native-zoom-1.5.png and native-zoom-2.png; the native setting was restored to 100%.
