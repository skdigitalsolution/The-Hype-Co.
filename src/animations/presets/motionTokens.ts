/**
 * Motion Design Tokens & Reference-Informed Presets — Phase 05
 *
 * Clearly separates values directly observed on Two26 Studio during Phase 01
 * from independent GSAP implementation defaults established for THE HYPE CO.
 * Actual full animations (preloader, hero, marquee, pinned scroll, 3D cards,
 * magnetic CTAs, DrawSVG nav, page transitions) will be implemented in their
 * dedicated component and page phases.
 */

export const MOTION_DURATION = {
  /** Micro-hover, pill state toggle, and subtle UI feedback (implementation default) */
  fast: 0.2,
  /** Navigation DrawSVG forward sweep (0.5s measured on Two26 .navbar-link-btn) */
  navHover: 0.5,
  /** Navigation DrawSVG reverse speed multiplier (1.4x measured on Two26) */
  navHoverReverseScale: 1.4,
  /** Standard entrance/exit transition (0.45s implementation default; ref estimated ~0.45–0.6s) */
  standard: 0.45,
  /** Hero entrance / editorial showcase card cycle (ref estimated ~0.6–0.9s) */
  slow: 0.75,
  /** Marquee single loop baseline (implementation default; ref estimated ~15–25s) */
  marqueeLoop: 20,
  /** Preloader entrance-to-ready target sequence (implementation default; ref estimated ~2.0–2.5s) */
  preloaderTotal: 2.1,
} as const;

export const MOTION_STAGGER = {
  /** Tight letter/word stagger for SplitText hero headings (implementation default) */
  tight: 0.04,
  /** Standard pill/card stagger across groups (implementation default) */
  standard: 0.08,
  /** Editorial section block stagger (implementation default) */
  relaxed: 0.14,
} as const;

export const MOTION_OFFSET = {
  /** Masked line/pill upward slide reveal (Y in px for non-percentage transforms) */
  revealY: 36,
  /** Subtle supporting copy or label translation (Y in px) */
  subtleY: 16,
  /** Media frame scroll entrance translation (Y in px) */
  mediaY: 48,
  /** Percentage translation for masked pill inner text (100% observed on Two26 .hero-pill-text) */
  maskedTextYPercent: 100,
  /** Magnetic CTA button follow multiplier (0.35x confirmed on Two26 .cta-btn) */
  magneticButtonFactor: 0.35,
  /** Magnetic CTA label/arrow follow multiplier (0.15x confirmed on Two26 .cta-btn) */
  magneticInnerFactor: 0.15,
} as const;

/**
 * 3D perspective card initial transform measured inline on Two26 `.project-card`
 * during Phase 01 live DOM inspection.
 */
export const MOTION_PERSPECTIVE_CARD = {
  perspectivePx: 800,
  initialRotateZDeg: -4,
  initialRotateYDeg: -16,
  initialRotateXDeg: 25,
  initialScale: 1.45,
  finalScale: 1,
} as const;

export const MOTION_EASE = {
  /** Primary smooth deceleration curve (implementation default) */
  standard: 'power3.out',
  /** Editorial text and curtain entrance/exit (implementation default) */
  reveal: 'power3.inOut',
  /** Soft UI panel/FAQ height transitions (implementation default) */
  gentle: 'power2.out',
  /** Scrubbed ScrollTrigger timelines and continuous marquees (measured linear scrub/loop) */
  linear: 'none',
  /** Magnetic CTA release snap (exact `elastic.out(1.1, 0.4)` measured on Two26 .cta-btn) */
  magneticElastic: 'elastic.out(1.1, 0.4)',
} as const;

export const REDUCED_MOTION_POLICY = {
  /** Collapse decorative motion durations to near-instant opacity settle */
  duration: 0.01,
  disablePinning: true,
  disableParallaxAndMarquee: true,
  disable3DTilt: true,
  preferPosterOverVideo: true,
} as const;

export type MotionPresetName =
  | 'preloader'
  | 'heroReveal'
  | 'scrollTextReveal'
  | 'marquee'
  | 'perspectiveCard3D'
  | 'servicePath'
  | 'magneticCta'
  | 'navHover'
  | 'pageTransition';

export interface MotionPresetSpec {
  id: MotionPresetName;
  label: string;
  trigger: 'load' | 'scroll-scrub' | 'scroll-enter' | 'continuous' | 'hover' | 'route';
  durationSec: number;
  ease: string;
  basis: 'reference-measured' | 'reference-estimated' | 'implementation-default';
  notes: string;
}

export const MOTION_PRESET_REGISTRY: ReadonlyArray<MotionPresetSpec> = [
  {
    id: 'preloader',
    label: 'Preloader Curtain & Mark Draw',
    trigger: 'load',
    durationSec: MOTION_DURATION.preloaderTotal,
    ease: MOTION_EASE.reveal,
    basis: 'reference-estimated',
    notes: 'Full blush overlay draw-in before triggering hero ready callback.',
  },
  {
    id: 'heroReveal',
    label: 'Hero Heading & Pill Reveal',
    trigger: 'load',
    durationSec: MOTION_DURATION.slow,
    ease: MOTION_EASE.standard,
    basis: 'reference-estimated',
    notes: 'Staggered H1 opacity/reveal + 100% masked pill inner text slide-up.',
  },
  {
    id: 'scrollTextReveal',
    label: 'Pinned Word-by-Word Scrub Reveal',
    trigger: 'scroll-scrub',
    durationSec: 1,
    ease: MOTION_EASE.linear,
    basis: 'reference-measured',
    notes: 'ScrollTrigger pinned SplitText transition from #F8B89B -> #FF5400 -> #000000.',
  },
  {
    id: 'marquee',
    label: 'Continuous Ribbon & Media Marquee',
    trigger: 'continuous',
    durationSec: MOTION_DURATION.marqueeLoop,
    ease: MOTION_EASE.linear,
    basis: 'reference-estimated',
    notes: 'Infinite linear horizontal loop; paused when prefers-reduced-motion is active.',
  },
  {
    id: 'perspectiveCard3D',
    label: '3D Perspective Work Card Un-Tilt',
    trigger: 'scroll-scrub',
    durationSec: MOTION_DURATION.slow,
    ease: MOTION_EASE.gentle,
    basis: 'reference-measured',
    notes:
      'Perspective 800px, rotate(-4deg) rotateY(-16deg) rotateX(25deg) scale(1.45) to flat scale(1).',
  },
  {
    id: 'servicePath',
    label: 'Services Winding S-Curve DrawSVG',
    trigger: 'scroll-scrub',
    durationSec: 1,
    ease: MOTION_EASE.linear,
    basis: 'reference-measured',
    notes: 'Scrubbed #FF5400 stroke over #F9C8B3 inactive track.',
  },
  {
    id: 'magneticCta',
    label: 'Magnetic CTA & Elastic Snap',
    trigger: 'hover',
    durationSec: MOTION_DURATION.standard,
    ease: MOTION_EASE.magneticElastic,
    basis: 'reference-measured',
    notes: '0.35x outer / 0.15x inner tracking on desktop pointers; elastic.out(1.1, 0.4) release.',
  },
  {
    id: 'navHover',
    label: 'Navigation Pill DrawSVG Fill',
    trigger: 'hover',
    durationSec: MOTION_DURATION.navHover,
    ease: MOTION_EASE.standard,
    basis: 'reference-measured',
    notes: '0.5s forward stroke fill, 1.4x speed reverse on desktop pointer leave.',
  },
  {
    id: 'pageTransition',
    label: 'Shared Overlay Route Transition',
    trigger: 'route',
    durationSec: MOTION_DURATION.standard,
    ease: MOTION_EASE.reveal,
    basis: 'implementation-default',
    notes: 'SPA transition curtain adapting Two26 MPA preloader continuity for React Router.',
  },
];
