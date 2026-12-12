import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { gsap, useGSAP } from '@/animations/core/gsap';
import { MOTION_DURATION, MOTION_EASE, MOTION_OFFSET } from '@/animations/presets/motionTokens';
import { ArrowIcon, type ArrowDirection } from '@/components/ui/ArrowIcon';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

export interface MagneticCTAProps {
  label?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
  dialogId?: string;
  arrowDirection?: ArrowDirection;
  size?: 'nav' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<MagneticCTAProps['size']>, string> = {
  nav: 'h-[max(2.65rem,2.75em)] pl-4 pr-1.5 text-[0.9rem] gap-2.5',
  md: 'h-[max(2.9rem,3em)] pl-5 pr-1.5 text-[0.95rem] gap-3',
  lg: 'h-[max(3.25rem,3.4em)] pl-6 pr-2 text-[1.05rem] gap-3.5',
};

const BADGE_SIZE_CLASSES: Record<NonNullable<MagneticCTAProps['size']>, string> = {
  nav: 'h-8 w-8',
  md: 'h-9 w-9',
  lg: 'h-10 w-10',
};

const BADGE_FLOOD_ANCHOR: Record<NonNullable<MagneticCTAProps['size']>, string> = {
  nav: 'right-1.5 h-8 w-8',
  md: 'right-1.5 h-9 w-9',
  lg: 'right-2 h-10 w-10',
};

function clampDelta(value: number, limit = 16): number {
  return Math.max(-limit, Math.min(limit, value));
}

/**
 * Reusable Magnetic CTA pill inspired by Two26 Studio's `.cta-btn`:
 * - Black pill with `#FF5400` circular arrow badge
 * - Fine-pointer cursor tracking via GSAP `quickTo` (`0.35x` outer / `0.15x` inner)
 * - Radial orange flood reveal and northeast arrow bounce on hover
 * - Elastic reset (`elastic.out(1.1, 0.4)`) on pointer leave
 * - Stable hit box + automatic disable on coarse pointers and reduced motion
 */
export function MagneticCTA({
  label = "Let's Talk",
  onClick,
  ariaLabel,
  dialogId,
  arrowDirection = 'up-right',
  size = 'nav',
  className,
}: MagneticCTAProps) {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  const hitButtonRef = useRef<HTMLButtonElement>(null);
  const trackWrapRef = useRef<HTMLSpanElement>(null);
  const innerContentRef = useRef<HTMLSpanElement>(null);
  const circleFloodRef = useRef<HTMLSpanElement>(null);
  const arrowWrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointer = () => setFinePointer(query.matches);
    syncPointer();
    query.addEventListener('change', syncPointer);
    return () => query.removeEventListener('change', syncPointer);
  }, []);

  const magneticActive = finePointer && !prefersReducedMotion;

  useGSAP(
    () => {
      return () => {
        if (trackWrapRef.current) gsap.killTweensOf(trackWrapRef.current);
        if (innerContentRef.current) gsap.killTweensOf(innerContentRef.current);
        if (circleFloodRef.current) gsap.killTweensOf(circleFloodRef.current);
        if (arrowWrapRef.current) gsap.killTweensOf(arrowWrapRef.current);
      };
    },
    { scope: hitButtonRef, dependencies: [magneticActive] },
  );

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (!magneticActive || !hitButtonRef.current) return;
    const rect = hitButtonRef.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);

    if (trackWrapRef.current) {
      gsap.to(trackWrapRef.current, {
        x: clampDelta(relX * MOTION_OFFSET.magneticButtonFactor, 14),
        y: clampDelta(relY * MOTION_OFFSET.magneticButtonFactor, 12),
        duration: 0.35,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    if (innerContentRef.current) {
      gsap.to(innerContentRef.current, {
        x: clampDelta(relX * MOTION_OFFSET.magneticInnerFactor, 6),
        y: clampDelta(relY * MOTION_OFFSET.magneticInnerFactor, 5),
        duration: 0.35,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  const handleEnter = () => {
    if (prefersReducedMotion) return;

    if (circleFloodRef.current) {
      gsap.to(circleFloodRef.current, {
        scale: 14,
        duration: MOTION_DURATION.standard,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    if (arrowWrapRef.current) {
      gsap.to(arrowWrapRef.current, {
        x: 1.5,
        y: -1.5,
        rotation: -18,
        duration: 0.3,
        ease: 'back.out(2)',
        overwrite: 'auto',
      });
    }
  };

  const handleLeave = () => {
    if (prefersReducedMotion) return;

    if (trackWrapRef.current) {
      gsap.to(trackWrapRef.current, {
        x: 0,
        y: 0,
        duration: 0.72,
        ease: MOTION_EASE.magneticElastic,
        overwrite: 'auto',
      });
    }

    if (innerContentRef.current) {
      gsap.to(innerContentRef.current, {
        x: 0,
        y: 0,
        duration: 0.72,
        ease: MOTION_EASE.magneticElastic,
        overwrite: 'auto',
      });
    }

    if (circleFloodRef.current) {
      gsap.to(circleFloodRef.current, {
        scale: 1,
        duration: 0.36,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    if (arrowWrapRef.current) {
      gsap.to(arrowWrapRef.current, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.28,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  return (
    <button
      ref={hitButtonRef}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      aria-label={ariaLabel ?? label}
      aria-haspopup={dialogId ? 'dialog' : undefined}
      aria-controls={dialogId}
      className={cn(
        'group relative inline-flex cursor-pointer items-center justify-center rounded-full bg-transparent p-0.5 focus-visible:outline-none',
        className,
      )}
    >
      <span
        ref={trackWrapRef}
        className={cn(
          'relative inline-flex items-center justify-between overflow-hidden rounded-full bg-[var(--color-brand-black)] font-medium text-[var(--color-brand-cream)] transition-colors duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[var(--color-brand-primary)] group-focus-visible:ring-offset-2',
          prefersReducedMotion &&
            'group-hover:bg-[var(--color-brand-primary)] group-hover:text-[var(--color-brand-black)]',
          SIZE_CLASSES[size],
        )}
      >
        {/* Expanding orange flood orb (z-0 beneath label & arrow) */}
        <span
          ref={circleFloodRef}
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-1/2 z-0 -translate-y-1/2 rounded-full bg-[var(--color-brand-primary)]',
            BADGE_FLOOD_ANCHOR[size],
          )}
        />
        <span
          ref={innerContentRef}
          className="relative z-10 inline-flex w-full items-center justify-between gap-inherit"
        >
          <span className="type-button whitespace-nowrap pr-2">{label}</span>
          <span
            aria-hidden="true"
            className={cn(
              'relative inline-flex shrink-0 items-center justify-center rounded-full text-[var(--color-brand-black)]',
              BADGE_SIZE_CLASSES[size],
            )}
          >
            <span ref={arrowWrapRef} className="relative z-10 inline-flex">
              <ArrowIcon direction={arrowDirection} size="sm" />
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
