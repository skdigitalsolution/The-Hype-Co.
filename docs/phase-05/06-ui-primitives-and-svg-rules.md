# 06 — Reusable UI Primitives & SVG Rules

## 1. Primitive Inventory

| Component | File | Variants / Capabilities | Accessibility |
| :--- | :--- | :--- | :--- |
| `Button` | [Button.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/Button.tsx) | `dark` (black pill + orange arrow badge), `primary` (orange pill + dark arrow badge), `outline`, `text`; sizes `sm`, `md`, `lg`; optional `showArrow`, `arrowDirection` | Native `<button type="button">`, visible `:focus-visible` orange ring, `disabled:opacity-45` |
| `Pill` | [Pill.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/Pill.tsx) | `nav`, `dark`, `orange`, `blush`, `sand`, `outline`; optional editorial `tiltDeg`; polymorphic (`<span>`, `<a>`, React Router `<Link>`) | Native link focus states when `to`/`href` provided |
| `TextLink` | [TextLink.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/TextLink.tsx) | Internal `<Link>` or external `<a>`, optional `external` security attrs, `showArrow`, toggleable underline | High-contrast underline offset + orange focus outline |
| `SectionLabel` | [SectionLabel.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/SectionLabel.tsx) | Uppercase tracked eyebrow (`0.08em`), accent dot, optional `index`, tones `default`, `accent`, `inverse` | Decorative orange indicator marked `aria-hidden="true"` |
| `ArrowIcon` | [ArrowIcon.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/ArrowIcon.tsx) | Directions `up-right`, `right`, `down-right`, `up`, `down`; sizes `sm`, `md`, `lg` | `aria-hidden="true"`, `focusable="false"`, inherits text color (`stroke-current`) |

## 2. SVG Visual Language Rules
Defined in [tokens.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/tokens.css) and `.icon-stroke` in [utilities.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/utilities.css):
- **Stroke Weight:** `--icon-stroke-width: 1.75`
- **Line Caps & Joins:** `stroke-linecap: round; stroke-linejoin: round; fill: none;`
- **Library Policy:** Zero third-party icon packages installed; functional UI glyphs remain minimal inline SVGs to avoid unused icon bundles. Proprietary Two26 hand/cat illustrations and animated services Lottie tracks were excluded per IP guidelines.

## 3. Interaction Boundaries
Phase 05 implements CSS `.transition-surface` hover transitions (`200ms cubic-bezier(0.22, 1, 0.36, 1)`) cleanly verified in Chrome DevTools (`#000000` -> `#FF5400` on `Let's Talk`; `#FDF8F5` -> `#FF5400` on `Nav Pill`). Advanced magnetic cursor physics (`0.35x`/`0.15x` + `elastic.out(1.1, 0.4)`) and DrawSVG hover paths are deferred to component implementation phases.
