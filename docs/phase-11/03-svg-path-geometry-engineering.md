# 03 — SVG Path Geometry Engineering

## 1. Dual Proportional Geometry Architecture

Path definitions live cleanly in [servicesGeometry.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/servicesGeometry.ts) and render inside [ServicesPath.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/ServicesSection/ServicesPath.tsx). Both SVG ribbons pair an inactive `#F9C8B3` underlay `<path>` with a scroll-scrubbed `#FF5400` active `<path>` sharing identical `pathD` geometry, round caps/joins, and proportional `aspect-ratio` containers.

| Spec Property | `DESKTOP_SERVICES_PATH` (`>= 768px`) | `MOBILE_SERVICES_PATH` (`<= 767.98px`) |
| :--- | :--- | :--- |
| ViewBox dimensions | `0 0 1600 2450` (`aspect-ratio: 1600 / 2450`) | `0 0 400 1760` (`aspect-ratio: 400 / 1760`) |
| Stroke properties | `strokeWidth: 16`, `round` cap & join | `strokeWidth: 8`, `round` cap & join |
| Measured arc length | `~9819` viewBox units | `~3091` viewBox units |
| Rollercoaster loops | `2` $C^1$ clockwise circular loops (`R = 92`) between Nodes 2–3 & 6–7 | `0` loops (clean alternating pocket S-wave) |

## 2. Calibrated Anchor & Progress Coordinates

All anchors use cubic Bézier arc-length integration (`250` subdivisions/segment) so `pathProgress` accurately reflects physical distance along the curve:

### Desktop (`1600x2450`) Anchors

| Node | Slug | `(xPct, yPct)` | Arc Progress `t` | Activation Threshold |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `events-live-experiences` | `68.125%, 10.4082%` | `0.0576` | `0.0256` |
| 2 | `exhibitions-trade-shows-conferences` | `30.000%, 21.8367%` | `0.1273` | `0.0953` |
| 3 | `experiential-marketing-brand-activations` | `70.000%, 36.5306%` | `0.2908` | `0.2588` |
| 4 | `mice-corporate-travel` | `32.500%, 48.3673%` | `0.4109` | `0.3789` |
| 5 | `weddings-social-celebrations` | `67.500%, 60.0000%` | `0.5364` | `0.5044` |
| 6 | `sports-entertainment` | `30.625%, 71.6327%` | `0.6648` | `0.6328` |
| 7 | `digital-integrated-communication` | `69.375%, 83.8776%` | `0.8262` | `0.7942` |
| 8 | `pr-media-engagement` | `33.750%, 94.0816%` | `0.9436` | `0.9116` |

### Mobile (`400x1760`) Alternating Pocket Anchors

| Node | Slug | `(xPct, yPct)` | Arc Progress `t` | Activation Threshold |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `events-live-experiences` | `18.5%, 10.2273%` | `0.1192` | `0.0872` |
| 2 | `exhibitions-trade-shows-conferences` | `81.5%, 22.1591%` | `0.2294` | `0.1974` |
| 3 | `experiential-marketing-brand-activations` | `18.5%, 34.0909%` | `0.3397` | `0.3077` |
| 4 | `mice-corporate-travel` | `81.5%, 46.0227%` | `0.4500` | `0.4180` |
| 5 | `weddings-social-celebrations` | `18.5%, 57.9545%` | `0.5602` | `0.5282` |
| 6 | `sports-entertainment` | `81.5%, 69.8864%` | `0.6705` | `0.6385` |
| 7 | `digital-integrated-communication` | `18.5%, 81.8182%` | `0.7808` | `0.7488` |
| 8 | `pr-media-engagement` | `81.5%, 93.1818%` | `0.8890` | `0.8570` |
