# 04 — Fluid Scaling & Breakpoint Architecture

## 1. Proportional Fluid Scaling Mechanism
Replicating Two26 Studio's proportional scaling architecture cleanly in [tokens.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/tokens.css) and [reset.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/reset.css):

- `html { font-size: 16px; }` keeps `rem` units deterministic across Tailwind utilities (`p-4`, `gap-4`, `max-w-*`).
- `body { font-size: var(--size-font); }` anchors `em`-based editorial typography (`.type-display-*`, `.type-section-heading`, `.type-manifesto`) to the current viewport via:
  ```css
  --size-unit: 16;
  --size-container: clamp(var(--size-container-min), 100vw, var(--size-container-max));
  --size-font: calc(var(--size-container) / (var(--size-container-ideal) / var(--size-unit)));
  ```

## 2. Reference-Aligned Breakpoints
Configured in both `@media` rules (`tokens.css`, `typography.css`, `layout.css`) and Tailwind v4 `@theme` tokens (`index.css`):

| Range | Breakpoint Scope | `--size-container-ideal` | `--size-container-min` | `--size-container-max` | Measured `--size-font` |
| :--- | :--- | ---: | ---: | ---: | :--- |
| `>= 992px` | Desktop (`--breakpoint-desktop: 992px`) | `1440` | `992px` | `1920px` | `21.33px` @ `1920px`, `16.01px` @ `1440px`, `11.38px` @ `1024px` |
| `768px – 991px` | Tablet (`--breakpoint-tablet: 768px`) | `834` | `768px` | `991px` | `14.75px` @ `768px` |
| `480px – 767px` | Mobile Landscape (`--breakpoint-mobile-lg: 480px`) | `550` | `480px` | `767px` | Proportional (`~13.96px` @ `480px` to `~22.31px` @ `767px`) |
| `320px – 479px` | Mobile Portrait (`<= 479px`) | `390` | `320px` | `479px` | `17.65px` @ `430px`, `16.01px` @ `390px`, `13.14px` @ `320px` |

## 3. Accessibility & Small-Desktop Guards
At `992px–1024px` and `320px`, raw `1em` drops below `14px` (`11.38px` at `1024px`; `13.14px` at `320px`). Rather than shrinking body text below legible limits, body and control typography rules apply `max(<px-floor>, <em-scale>)`:
- `.type-body`: `max(0.9375rem, 1em)` -> holds at **`15px`** at both `1024px` and `320px` while scaling up to `21.33px` on `1920px` desktops.
- `.type-body-sm`, `.type-pill`, `.type-button`, `.type-nav`: **`14px` minimum**.
- `.type-label`, `.type-caption`: **`12px` minimum**.
