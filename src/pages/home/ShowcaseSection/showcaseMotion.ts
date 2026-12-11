/**
 * Motion parameters grounded in targeted Chrome DevTools inspection of Two26 Studio:
 * - Infinite marquee idle speed: ~144 px/s (direction -1 on idle/downward scroll, +1 on reverse)
 * - Scroll boost decay: 0.92 per tick
 * - Proximity scale: 0.95 at viewport center -> 1.0 toward edges
 * - Perspective card reveal: clipPath inset(42.5%) + radius 36px + rotate(±4deg) rotateY(±16deg) rotateX(25deg) scale(1.45) -> flat
 * - ScrollTrigger: start 'top 85%', toggleActions 'play none none reverse', duration 1.25s power3.out
 */
export const SHOWCASE_MARQUEE_MOTION = {
  /** Base horizontal speed in px/s (measured ~144.69 px/s on ref) */
  baseSpeedPxPerSec: 144,
  /** Maximum temporary velocity multiplier factor during fast wheel scrolling */
  maxBoostPxPerSec: 420,
  /** Exponential per-60fps-frame boost decay factor (measured 0.92) */
  boostDecayPerFrame: 0.92,
  /** Minimum scale at horizontal center of the viewport (measured 0.95) */
  centerMinScale: 0.95,
  /** Normalized half-width divisor for proximity scale falloff (measured 0.45 * width) */
  proximityRadiusFactor: 0.45,
} as const;

export interface PerspectivePreset {
  rotateZ: number;
  rotateY: number;
  rotateX: number;
  scale: number;
  clipInset: string;
  radiusPx: number;
}

export function getCardInitialPerspective(index: number, isMobile: boolean): PerspectivePreset {
  const sign = index % 2 === 0 ? -1 : 1;

  if (isMobile) {
    return {
      rotateZ: sign * 3,
      rotateY: sign * 10,
      rotateX: 18,
      scale: 1.22,
      clipInset: 'inset(32% 32% 32% 32%)',
      radiusPx: 28,
    };
  }

  return {
    rotateZ: sign * 4,
    rotateY: sign * 16,
    rotateX: 25,
    scale: 1.45,
    clipInset: 'inset(42.5% 42.5% 42.5% 42.5%)',
    radiusPx: 36,
  };
}

export const SHOWCASE_CARD_ENTRANCE = {
  perspectivePx: 800,
  durationSec: 1.25,
  ease: 'power3.out',
  triggerStart: 'top 85%',
  toggleActions: 'play none none reverse',
} as const;

export const SHOWCASE_CARD_HOVER = {
  /** Independent sweeping spline inside viewBox 0 0 709 1012 */
  brushPathD: 'M80,-40 C280,170 40,390 675,290 C110,590 615,670 65,940 C385,840 655,1030 695,1070',
  strokeWidthEnd: 1380,
  durationSec: 1.15,
  reverseTimeScale: 1.3,
  ease: 'power1.inOut',
} as const;
