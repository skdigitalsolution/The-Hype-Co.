import { useEffect, useRef, useState } from 'react';
import { gsap, SplitText, useGSAP } from '@/animations/core/gsap';
import { COMPANY_CONFIG } from '@/config/company';
import { BRAND_LOGO } from '@/data/assets';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const READINESS_LIMIT_MS = 750;
const INTRO_DEADLINE_MS = 4600;

/**
 * Document-lifecycle signature brand opening (~2.65s):
 * Stage 01 Formation -> Stage 02 Emblem Assembly -> Stage 03 Brand Name ("The Hype Co.") ->
 * Stage 04 Complete Brand Identity -> Stage 05 Brand Transformation -> Stage 06 Website Reveal.
 */
export function Preloader() {
  const reduced = useReducedMotion();
  const { preloaderStatus, lockScroll, unlockScroll, markPreloaderExiting, completePreloader } =
    useInteraction();
  const active = preloaderStatus !== 'ready';
  const [emblemFailed, setEmblemFailed] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const lockup = useRef<HTMLDivElement>(null);
  const dockGroup = useRef<HTMLDivElement>(null);
  const emblem = useRef<HTMLDivElement>(null);
  const circle = useRef<HTMLImageElement>(null);
  const letter = useRef<HTMLImageElement>(null);
  const completeEmblem = useRef<HTMLImageElement>(null);
  const brandNameRef = useRef<HTMLParagraphElement>(null);
  const tagline = useRef<HTMLImageElement>(null);
  const energy = useRef<SVGSVGElement>(null);
  const curtain = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active) lockScroll('preloader');
    else unlockScroll('preloader');
    return () => unlockScroll('preloader');
  }, [active, lockScroll, unlockScroll]);

  useGSAP(
    () => {
      const overlay = root.current;
      const actor = dockGroup.current;
      const emblemBox = emblem.current;
      const composition = lockup.current;
      const nameEl = brandNameRef.current;
      if (!active || !overlay || !actor || !emblemBox || !composition || !nameEl) return;

      let cancelled = false;
      let finished = false;
      let docking = false;
      let frame = 0;
      let timeline: gsap.core.Timeline | undefined;
      let dockTween: gsap.core.Tween | undefined;
      let exitTween: gsap.core.Tween | undefined;
      let split: SplitText | undefined;
      let readinessTimer = 0;
      let reducedHoldTimer = 0;

      document.documentElement.dataset.brandIntro = 'active';
      overlay.dataset.brandStage = 'formation';

      const finish = () => {
        if (cancelled || finished) return;
        finished = true;
        timeline?.pause();
        dockTween?.kill();
        exitTween?.kill();
        clearTimeout(reducedHoldTimer);
        gsap.set(actor, { opacity: 0 });
        delete document.documentElement.dataset.brandIntro;
        completePreloader();
      };

      const deadline = window.setTimeout(finish, reduced ? 1400 : INTRO_DEADLINE_MS);

      const emblemImages = [circle.current, letter.current, completeEmblem.current].filter(
        (image): image is HTMLImageElement => Boolean(image),
      );
      const images = [...emblemImages, tagline.current].filter((image): image is HTMLImageElement =>
        Boolean(image),
      );
      const poster = document.querySelector<HTMLImageElement>('.home-hero-media-image');

      const readiness = Promise.race([
        Promise.all([
          document.fonts.ready.catch(() => undefined),
          ...images.map((image) => image.decode().catch(() => undefined)),
          poster?.decode().catch(() => undefined),
        ]),
        new Promise<void>((resolve) => {
          readinessTimer = window.setTimeout(resolve, READINESS_LIMIT_MS);
        }),
      ]);

      const targetGeometry = () => {
        const target = [
          ...document.querySelectorAll<HTMLElement>('.hype-header [data-brand-dock-target]'),
        ].find((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        });
        if (!target) return null;

        const end = target.getBoundingClientRect();
        const compRect = composition.getBoundingClientRect();
        const baseWidth = actor.offsetWidth;
        const baseHeight = actor.offsetHeight;
        if (!baseWidth || !baseHeight || !end.width || !end.height) return null;

        const scale = end.height / baseHeight;
        return {
          x: end.left + end.width / 2 - (compRect.left + actor.offsetLeft + baseWidth / 2),
          y: end.top + end.height / 2 - (compRect.top + actor.offsetTop + baseHeight / 2),
          scaleX: scale,
          scaleY: scale,
        };
      };

      const retarget = () => {
        frame = 0;
        if (!docking || cancelled || finished) return;
        const geometry = targetGeometry();
        if (!geometry) {
          dockTween?.kill();
          dockTween = gsap.to(actor, { opacity: 0, duration: 0.2 });
          return;
        }
        dockTween?.kill();
        const remaining = Math.max(0, 2.26 - (timeline?.time() ?? 2.26));
        if (remaining > 0.03) {
          dockTween = gsap.to(actor, { ...geometry, duration: remaining, ease: 'power3.inOut' });
        } else {
          gsap.set(actor, geometry);
        }
      };

      const scheduleRetarget = () => {
        if (!frame && docking) frame = requestAnimationFrame(retarget);
      };

      const resize = new ResizeObserver(scheduleRetarget);
      resize.observe(composition);
      const header = document.querySelector('.hype-header');
      if (header) resize.observe(header);
      window.addEventListener('resize', scheduleRetarget);

      const onVisibilityChange = () => {
        if (document.hidden) finish();
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      gsap.set(actor, { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, transformOrigin: '50% 50%' });
      gsap.set(emblemBox, { scale: 1, opacity: 1, transformOrigin: '50% 50%' });
      gsap.set(curtain.current, { yPercent: 0 });
      gsap.set(overlay, { opacity: 1 });

      if (document.hidden) {
        finish();
      } else if (reduced) {
        // Reduced motion: brief static lockup ("The Hype Co." + transparent H emblem + tagline) then immediate fade entry.
        const hiddenRasters = [circle.current, letter.current].filter(Boolean);
        const visibleEls = [nameEl, tagline.current, completeEmblem.current].filter(Boolean);
        if (energy.current) gsap.set(energy.current, { opacity: 0 });
        if (hiddenRasters.length) gsap.set(hiddenRasters, { opacity: 0 });
        if (visibleEls.length) gsap.set(visibleEls, { opacity: 1, y: 0 });

        void readiness.then(() => {
          if (cancelled || finished) return;
          overlay.dataset.brandStage = 'identity';
          reducedHoldTimer = window.setTimeout(() => {
            if (cancelled || finished) return;
            overlay.dataset.brandStage = 'website-reveal';
            markPreloaderExiting();
            exitTween = gsap.to(overlay, { opacity: 0, duration: 0.18, onComplete: finish });
          }, 260);
        });
      } else {
        const paths = energy.current?.querySelectorAll('path');
        const canAnimateRasters =
          !emblemFailed && Boolean(circle.current && letter.current && completeEmblem.current);

        gsap.set(paths ?? [], { drawSVG: '0% 0%' });
        if (energy.current) gsap.set(energy.current, { opacity: 1 });
        if (tagline.current) gsap.set(tagline.current, { opacity: 0, y: 10 });

        if (canAnimateRasters) {
          gsap.set(emblemBox, { scale: 0.78 });
          gsap.set(completeEmblem.current, { opacity: 0 });
          gsap.set(circle.current, { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' });
          gsap.set(letter.current, { opacity: 1, clipPath: 'inset(0% 100% 0% 0%)' });
        } else {
          gsap.set(emblemBox, { scale: 0.85, opacity: 0 });
        }

        split = SplitText.create(nameEl, {
          type: 'words,chars',
          mask: 'chars',
          charsClass: 'hype-preloader-brand-char',
        });
        gsap.set(split.chars, { yPercent: 115, opacity: 0 });

        timeline = gsap.timeline({ paused: true, onComplete: finish });

        // Stage 01 — Formation (0.00s -> 0.36s)
        timeline
          .to(
            paths ?? [],
            { drawSVG: '0% 100%', duration: 0.28, stagger: 0.04, ease: 'power2.out' },
            0,
          )
          .addPause(0.36, () => {
            void readiness.then(() => {
              if (cancelled || finished) return;
              if (emblemImages.some((img) => !img.naturalWidth)) {
                setEmblemFailed(true);
              }
              timeline?.resume();
            });
          })

          // Stage 02 — Emblem Assembly (0.36s -> 0.86s)
          .call(
            () => {
              overlay.dataset.brandStage = 'assembly';
            },
            [],
            0.36,
          )
          .to(emblemBox, { scale: 1.08, opacity: 1, duration: 0.34, ease: 'power3.out' }, 0.36);

        if (canAnimateRasters) {
          timeline
            .to(
              circle.current,
              { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.38, ease: 'power2.out' },
              0.36,
            )
            .to(
              letter.current,
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.28, ease: 'power2.out' },
              0.48,
            )
            .set(completeEmblem.current, { opacity: 1 }, 0.82)
            .set([circle.current, letter.current], { opacity: 0 }, 0.82);
        }

        timeline
          .to(energy.current, { opacity: 0, duration: 0.18 }, 0.64)
          .to(emblemBox, { scale: 1, duration: 0.2, ease: 'power2.out' }, 0.7)

          // Stage 03 — Brand Name Reveal: "The Hype Co." masked character reveal (0.86s -> 1.34s)
          .call(
            () => {
              overlay.dataset.brandStage = 'brand-name';
            },
            [],
            0.86,
          )
          .to(
            split.chars,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.022,
              ease: 'power3.out',
            },
            0.86,
          )

          // Stage 04 — Complete Brand Identity + brief visual hold (1.34s -> 1.76s)
          .call(
            () => {
              overlay.dataset.brandStage = 'identity';
            },
            [],
            1.34,
          )
          .to(tagline.current, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }, 1.34)

          // Stage 05 — Brand Transformation: unified lockup (emblem + "The Hype Co.") scales to Header (1.76s -> 2.26s)
          .call(
            () => {
              overlay.dataset.brandStage = 'transformation';
              docking = true;
              markPreloaderExiting();
              retarget();
            },
            [],
            1.76,
          )
          .to(tagline.current, { opacity: 0, y: -4, duration: 0.18, ease: 'power2.in' }, 1.76)

          // Stage 06 — Website Reveal (2.26s -> 2.68s)
          .call(
            () => {
              overlay.dataset.brandStage = 'website-reveal';
              retarget();
            },
            [],
            2.26,
          )
          .to(curtain.current, { yPercent: -100, duration: 0.42, ease: 'power3.inOut' }, 2.26);

        timeline.play(0);
      }

      return () => {
        cancelled = true;
        clearTimeout(deadline);
        clearTimeout(readinessTimer);
        clearTimeout(reducedHoldTimer);
        cancelAnimationFrame(frame);
        resize.disconnect();
        window.removeEventListener('resize', scheduleRetarget);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        timeline?.kill();
        dockTween?.kill();
        exitTween?.kill();
        split?.revert();
        delete document.documentElement.dataset.brandIntro;
      };
    },
    {
      scope: root,
      dependencies: [active, reduced, emblemFailed, markPreloaderExiting, completePreloader],
      revertOnUpdate: true,
    },
  );

  if (!active) return null;

  return (
    <div
      ref={root}
      className="hype-preloader"
      role="status"
      aria-live="polite"
      aria-label={`Loading ${COMPANY_CONFIG.legalTitle}`}
      data-preloader-status={preloaderStatus}
      data-brand-stage="formation"
    >
      <div ref={curtain} className="hype-preloader-curtain" aria-hidden="true" />
      <div ref={lockup} className="hype-preloader-lockup" aria-hidden="true">
        <div ref={dockGroup} className="hype-preloader-dock-group">
          <div ref={emblem} className="hype-preloader-emblem">
            <svg
              ref={energy}
              className="hype-preloader-energy"
              viewBox="0 0 720 720"
              fill="none"
              aria-hidden="true"
            >
              <path d="M100 350C75 165 230 65 355 70" />
              <path d="M635 330C670 505 500 650 365 655" />
              <path d="M175 590C70 500 40 405 85 310" />
            </svg>
            {emblemFailed ? (
              <span className="hype-preloader-emblem-fallback">H</span>
            ) : (
              <>
                <img
                  ref={circle}
                  src={BRAND_LOGO.layers.circle}
                  alt=""
                  width="400"
                  height="400"
                  onError={() => setEmblemFailed(true)}
                  className="hype-preloader-circle"
                />
                <img
                  ref={letter}
                  src={BRAND_LOGO.layers.h}
                  alt=""
                  width="400"
                  height="400"
                  onError={() => setEmblemFailed(true)}
                  className="hype-preloader-h"
                />
                <img
                  ref={completeEmblem}
                  src={BRAND_LOGO.layers.emblem}
                  alt=""
                  width="400"
                  height="400"
                  onError={() => setEmblemFailed(true)}
                  className="hype-preloader-original-emblem"
                />
              </>
            )}
          </div>
          <p ref={brandNameRef} className="hype-preloader-brand-name">
            {COMPANY_CONFIG.legalTitle}
          </p>
        </div>
        <img
          ref={tagline}
          src={BRAND_LOGO.layers.tagline}
          alt=""
          width="800"
          height="38"
          className="hype-preloader-tagline"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
    </div>
  );
}
