import { useEffect, useRef } from 'react';
import { DrawSVGPlugin, gsap, useGSAP } from '@/animations/core/gsap';
import {
  MOTION_DURATION,
  MOTION_EASE,
  REDUCED_MOTION_POLICY,
} from '@/animations/presets/motionTokens';
import { COMPANY_CONFIG } from '@/config/company';
import { BRAND_ASSETS } from '@/data/assets';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const MAX_PRELOADER_WAIT_MS = 3000;
const MIN_VISUAL_BEAT_MS = 1450;

function waitForFontsAndLogo(imgEl: HTMLImageElement | null, minDelayMs: number): Promise<void> {
  const fontPromise =
    typeof document !== 'undefined' && document.fonts
      ? document.fonts.ready.then(() => undefined).catch(() => undefined)
      : Promise.resolve();

  const imgPromise =
    imgEl && !imgEl.complete
      ? new Promise<void>((resolve) => {
          const onDone = () => {
            imgEl.removeEventListener('load', onDone);
            imgEl.removeEventListener('error', onDone);
            resolve();
          };
          imgEl.addEventListener('load', onDone, { once: true });
          imgEl.addEventListener('error', onDone, { once: true });
        })
      : Promise.resolve();

  const minBeatPromise = new Promise<void>((resolve) => {
    window.setTimeout(resolve, minDelayMs);
  });

  const maxTimeoutPromise = new Promise<void>((resolve) => {
    window.setTimeout(resolve, MAX_PRELOADER_WAIT_MS);
  });

  return Promise.race([
    Promise.all([fontPromise, imgPromise, minBeatPromise]).then(() => undefined),
    maxTimeoutPromise,
  ]);
}

/**
 * Full-screen `#F9E2E1` Blush Preloader:
 * - Draws an original SVG orbital geometry frame (`DrawSVGPlugin`) around the unmodified logo
 * - Coordinates document.fonts + logo readiness with a strict 3s fail-safe timeout
 * - Runs once per browser session (with dev-only replay helper via InteractionContext)
 * - Collapses safely for `prefers-reduced-motion` without blocking navigation
 */
export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const { preloaderStatus, lockScroll, unlockScroll, markPreloaderExiting, completePreloader } =
    useInteraction();

  const overlayRef = useRef<HTMLDivElement>(null);
  const logoCardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const outerRingRef = useRef<SVGCircleElement>(null);
  const accentArcRef = useRef<SVGPathElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  const isActive = preloaderStatus !== 'ready';

  // Hold scroll lock strictly while preloader overlay is active
  useEffect(() => {
    if (isActive) {
      lockScroll('preloader');
    } else {
      unlockScroll('preloader');
    }

    return () => {
      unlockScroll('preloader');
    };
  }, [isActive, lockScroll, unlockScroll]);

  useGSAP(
    () => {
      if (preloaderStatus !== 'pending' || !overlayRef.current) {
        return;
      }

      let cancelled = false;
      const overlay = overlayRef.current;

      if (prefersReducedMotion) {
        gsap.set(overlay, { opacity: 1, yPercent: 0 });
        if (outerRingRef.current) gsap.set(outerRingRef.current, { drawSVG: '100%' });
        if (accentArcRef.current) gsap.set(accentArcRef.current, { drawSVG: '100%' });

        void waitForFontsAndLogo(imgRef.current, 150).then(() => {
          if (cancelled) return;
          markPreloaderExiting();
          gsap.to(overlay, {
            opacity: 0,
            duration: REDUCED_MOTION_POLICY.duration + 0.14,
            ease: 'power1.out',
            onComplete: () => {
              if (!cancelled) completePreloader();
            },
          });
        });

        return () => {
          cancelled = true;
          gsap.killTweensOf(overlay);
        };
      }

      // Reset initial states cleanly (StrictMode-safe)
      gsap.set(overlay, { opacity: 1, yPercent: 0 });
      if (logoCardRef.current) {
        gsap.set(logoCardRef.current, {
          opacity: 0,
          scale: 0.84,
          clipPath: 'inset(12% round 20px)',
        });
      }
      if (outerRingRef.current) {
        gsap.set(outerRingRef.current, {
          drawSVG: '0%',
          rotation: -90,
          transformOrigin: 'center center',
        });
      }
      if (accentArcRef.current) {
        gsap.set(accentArcRef.current, { drawSVG: '0%' });
      }
      if (captionRef.current) {
        gsap.set(captionRef.current, { opacity: 0, y: 12 });
      }

      const introTl = gsap.timeline();
      if (outerRingRef.current) {
        introTl.to(outerRingRef.current, {
          drawSVG: '100%',
          duration: 0.95,
          ease: MOTION_EASE.reveal,
        });
      }
      if (accentArcRef.current) {
        introTl.to(
          accentArcRef.current,
          {
            drawSVG: '100%',
            duration: 0.75,
            ease: MOTION_EASE.standard,
          },
          '-=0.7',
        );
      }
      if (logoCardRef.current) {
        introTl.to(
          logoCardRef.current,
          {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% round 20px)',
            duration: 0.65,
            ease: MOTION_EASE.standard,
          },
          '-=0.6',
        );
      }
      if (captionRef.current) {
        introTl.to(
          captionRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: MOTION_EASE.standard,
          },
          '-=0.35',
        );
      }

      void waitForFontsAndLogo(imgRef.current, MIN_VISUAL_BEAT_MS).then(() => {
        if (cancelled) return;
        markPreloaderExiting();

        gsap
          .timeline({
            onComplete: () => {
              if (!cancelled) completePreloader();
            },
          })
          .to([logoCardRef.current, captionRef.current].filter(Boolean), {
            opacity: 0,
            y: -14,
            duration: 0.28,
            ease: 'power2.in',
          })
          .to(
            overlay,
            {
              yPercent: -100,
              duration: MOTION_DURATION.standard + 0.1,
              ease: MOTION_EASE.reveal,
            },
            '-=0.1',
          );
      });

      return () => {
        cancelled = true;
        introTl.kill();
        gsap.killTweensOf(
          [
            overlay,
            logoCardRef.current,
            outerRingRef.current,
            accentArcRef.current,
            captionRef.current,
          ].filter(Boolean),
        );
      };
    },
    {
      scope: overlayRef,
      dependencies: [
        preloaderStatus,
        prefersReducedMotion,
        DrawSVGPlugin,
        completePreloader,
        markPreloaderExiting,
      ],
    },
  );

  if (!isActive) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${COMPANY_CONFIG.brandName}`}
      data-preloader-status={preloaderStatus}
      className="hype-preloader"
    >
      <div className="hype-preloader-stage">
        <svg
          viewBox="0 0 240 240"
          aria-hidden="true"
          focusable="false"
          className="hype-preloader-orbital-svg"
        >
          <circle
            cx="120"
            cy="120"
            r="108"
            fill="none"
            stroke="var(--color-brand-path-inactive)"
            strokeWidth="2.5"
          />
          <circle
            ref={outerRingRef}
            cx="120"
            cy="120"
            r="108"
            fill="none"
            stroke="var(--color-brand-primary)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            ref={accentArcRef}
            d="M42 42 A110 110 0 0 1 198 42"
            fill="none"
            stroke="var(--color-brand-black)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <div ref={logoCardRef} className="hype-preloader-logo-card">
          <img
            ref={imgRef}
            src={BRAND_ASSETS.variants[400].url}
            width={400}
            height={400}
            alt={COMPANY_CONFIG.brandName}
            decoding="sync"
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <div ref={captionRef} className="mt-6 flex flex-col items-center gap-1 text-center">
        <span className="type-label text-[var(--color-text-primary)]">
          {COMPANY_CONFIG.brandName}
        </span>
        <span className="type-caption text-[var(--color-text-muted)]">
          {COMPANY_CONFIG.tagline}
        </span>
      </div>
    </div>
  );
}
