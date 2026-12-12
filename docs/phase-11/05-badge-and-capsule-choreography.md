# 05 — Service Badge & Capsule Choreography

## 1. Synchronized Pop Sequence

Every [ServiceNode.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/ServiceNode.tsx) renders a semantic display heading with inline emblem (`[data-service-badge]`) and rotated scope capsule (`[data-service-capsule]`).

- **Display Word Visibility:** Condensed uppercase service titles remain visible in `#FF5400` along the cream canvas from entry, matching Two26 Studio's static-title / dynamic-badge hierarchy.
- **Lead Activation Offset:** Each node's activation threshold leads its geometric path progress (`getActivationThreshold(pathProgress) = Math.max(0.01, pathProgress - 0.032)`) so emblems pop right as the advancing `#FF5400` stroke meets them.
- **Spring Physics:** Both badge (`delay: 0`) and capsule (`delay: 0.06s`) animate `scale: 0 -> 1, opacity: 0 -> 1` in `0.44s` using `'back.out(3.5)'` (`overwrite: 'auto'`).
- **Reverse Scroll Hysteresis:** Scrolling upward past `threshold - 0.015` cleanly reverses `[badge, capsule]` back to `scale: 0, opacity: 0` (`0.22s`, `'power2.in'`) without boundary flicker.

## 2. Transform Isolation & Pointer Interaction

To prevent CSS hover rules or GSAP scale animations from clobbering editorial tilt angles (`-5deg`, `4.5deg`, `4deg`), rotation (`transform: rotate(var(--capsule-tilt))`) lives on wrapper `.home-services-capsule-tilt`, while GSAP animates `scale` and `opacity` directly on child `.home-services-capsule`. Inside `@media (hover: hover) and (pointer: fine)`, hovering `.home-services-node-card` smoothly scales `.home-services-emblem` (`scale(1.1) rotate(-6deg)`) and fills `.home-services-capsule` with `#FF5400` / cream text.
