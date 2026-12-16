import { useRef } from 'react';
import { Link } from 'react-router';
import { gsap, ScrollTrigger, useGSAP } from '@/animations/core/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SHOWCASE_CARDS, SHOWCASE_SECTION_COPY } from '../showcaseContent';
import { ShowcaseCard } from './ShowcaseCard';
import { SHOWCASE_CARD_ENTRANCE, getCardInitialPerspective } from './showcaseMotion';

/**
 * Responsive 3 -> 2 -> 1 showcase card grid driven by per-card ScrollTrigger 3D-to-flat transitions:
 * - clipPath inset(42.5%) + borderRadius 36px -> inset(0%) + 0px
 * - perspective(800px) rotate(±4deg) rotateY(±16deg) rotateX(25deg) scale(1.45) -> flat (scale 1)
 * - Coordinates cleanly below pinned AboutSection via refreshPriority: -1
 */
export function ShowcaseGrid({ ready }: { ready: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const gridWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = gridWrapRef.current;
      if (!ready || prefersReducedMotion || !container) return;

      let active = true;
      const masks = gsap.utils.toArray<HTMLElement>('[data-showcase-mask]', container);
      if (!masks.length) return;

      const mm = gsap.matchMedia();

      const buildTriggers = (isMobile: boolean) => {
        masks.forEach((mask, idx) => {
          const card = mask.querySelector<HTMLElement>('[data-showcase-card]');
          if (!card) return;

          const initial = getCardInitialPerspective(idx, isMobile);

          gsap.set(mask, {
            clipPath: initial.clipInset,
            borderRadius: `${initial.radiusPx}px`,
          });

          gsap.set(card, {
            transformPerspective: SHOWCASE_CARD_ENTRANCE.perspectivePx,
            transformOrigin: '50% 50%',
            rotate: initial.rotateZ,
            rotateY: initial.rotateY,
            rotateX: initial.rotateX,
            scale: initial.scale,
          });

          gsap
            .timeline({
              defaults: {
                duration: SHOWCASE_CARD_ENTRANCE.durationSec,
                ease: SHOWCASE_CARD_ENTRANCE.ease,
              },
              scrollTrigger: {
                id: `home-showcase-card-${idx}`,
                trigger: mask,
                start: SHOWCASE_CARD_ENTRANCE.triggerStart,
                toggleActions: SHOWCASE_CARD_ENTRANCE.toggleActions,
                refreshPriority: -1,
                invalidateOnRefresh: true,
              },
            })
            .to(
              mask,
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                borderRadius: '0px',
              },
              0,
            )
            .to(
              card,
              {
                rotate: 0,
                rotateY: 0,
                rotateX: 0,
                scale: 1,
              },
              0,
            );
        });
      };

      mm.add('(max-width: 767px)', () => {
        buildTriggers(true);
      });

      mm.add('(min-width: 768px)', () => {
        buildTriggers(false);
      });

      void document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });

      return () => {
        active = false;
        mm.revert();
        gsap.set(masks, { clearProps: 'clipPath,borderRadius' });
        gsap.set(container.querySelectorAll('[data-showcase-card]'), {
          clearProps: 'transform,transformOrigin,transformPerspective',
        });
      };
    },
    { scope: gridWrapRef, dependencies: [ready, prefersReducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={gridWrapRef} className="home-showcase-grid-wrap">
      <div className="home-showcase-grid">
        {SHOWCASE_CARDS.map((card) => (
          <ShowcaseCard key={card.id} card={card} ready={ready} />
        ))}
      </div>

      <p className="type-caption mt-8 px-1 text-center text-[var(--color-text-muted)]">
        {SHOWCASE_SECTION_COPY.disclaimer}
      </p>
      <div className="mt-6 flex justify-center">
        <Link
          to="/work"
          className="inline-flex min-h-11 items-center gap-4 rounded-full border border-black/20 px-6 py-3 text-sm hover:border-brand-primary"
        >
          View Experiences <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
