import { useRef } from 'react';
import { useGSAP } from '@/animations/core/gsap';
import { VIDEO_REGISTRY } from '@/data/assets';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { UpgradedPhotoId } from '@/types/media';
import { ServiceDetailLayout } from '../components/ServiceDetailLayout';
import { ServicePhoto } from '../components/ServicePhoto';
import { SPORTS_ENTERTAINMENT_CONTENT } from './sportsContent';
import { setupSportsMotion } from './sportsMotion';
import './sports.css';

const CATEGORY_THUMBS: Record<
  string,
  { kind: 'photo'; id: UpgradedPhotoId } | { kind: 'poster'; videoId: 'VID-01' }
> = {
  'sports-events': { kind: 'photo', id: 'PHOTO-SPORTS-STADIUM' },
  'live-concerts': { kind: 'photo', id: 'PHOTO-CONCERT-ARENA' },
  'entertainment-events': { kind: 'photo', id: 'PHOTO-NIGHT-CROWD' },
  'cultural-programmes': { kind: 'poster', videoId: 'VID-01' },
  festivals: { kind: 'photo', id: 'PHOTO-FESTIVAL-DUSK' },
  'stage-production': { kind: 'photo', id: 'PHOTO-SOUND-CONSOLE' },
};

function renderSportsCategoryThumb(categoryId: string) {
  const thumb = CATEGORY_THUMBS[categoryId];
  if (!thumb) return <ServicePhoto id="PHOTO-STAGE-RIG" decorative />;
  if (thumb.kind === 'poster') {
    const vid = VIDEO_REGISTRY[thumb.videoId];
    return (
      <img
        src={vid.posterUrl}
        width={vid.posterWidth}
        height={vid.posterHeight}
        alt=""
        loading="lazy"
        decoding="async"
      />
    );
  }
  return <ServicePhoto id={thumb.id} decorative />;
}

/**
 * Lazy-loaded Phase 24 route module for `/services/sports-entertainment` (`SRV-06`).
 */
export function Component() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const { hasCompletedPreloader } = useInteraction();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!scopeRef.current) return;
      return setupSportsMotion({
        root: scopeRef.current,
        reducedMotion,
        ready: hasCompletedPreloader,
      });
    },
    {
      scope: scopeRef,
      dependencies: [hasCompletedPreloader, reducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={scopeRef}>
      <ServiceDetailLayout
        config={SPORTS_ENTERTAINMENT_CONTENT}
        renderCategoryEmblem={renderSportsCategoryThumb}
        capabilitiesIllustration={
          <figure className="sports-cap-figure">
            <div className="sports-cap-frame">
              <ServicePhoto id="PHOTO-STAGE-RIG" />
              <svg
                className="sports-cap-rays"
                viewBox="0 0 480 360"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  className="sdetail-cap-ray"
                  d="M96 42 L58 290"
                  stroke="#FF5400"
                  strokeWidth="2.4"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <path
                  className="sdetail-cap-ray"
                  d="M240 36 L240 296"
                  stroke="#FF5400"
                  strokeWidth="2.6"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <path
                  className="sdetail-cap-ray"
                  d="M384 42 L422 290"
                  stroke="#FF5400"
                  strokeWidth="2.4"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <figcaption className="sdetail-caption">
              Stage lighting towers and production rigging (Unsplash commercial stock). Illustrates
              backstage coordination rather than owned inventory.
            </figcaption>
          </figure>
        }
      />
    </div>
  );
}
