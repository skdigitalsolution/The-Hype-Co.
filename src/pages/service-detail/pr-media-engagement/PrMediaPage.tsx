import { ServiceDetailLayout } from '../components/ServiceDetailLayout';
import { ServicePhoto } from '../components/ServicePhoto';
import { CONTENT } from './content';
import { setupPrMediaMotion } from './prMediaMotion';
import './prMedia.css';

const THUMBNAILS: Record<string, UpgradedPhotoId> = {
  'creative-concepts': 'PHOTO-SEMINAR',
  'visual-presentation': 'PHOTO-PODIUM',
  'production-coordination': 'PHOTO-PR-CAMERA',
  'on-ground-execution': 'PHOTO-PR-INTERVIEW',
};
export function Component() {
  const root = useRef<HTMLDivElement>(null);
  const { hasCompletedPreloader } = useInteraction();
  const reducedMotion = useReducedMotion();
  useGSAP(
    () => {
      if (!root.current) return;
      return setupPrMediaMotion({
        root: root.current,
        ready: hasCompletedPreloader,
        reducedMotion,
      });
    },
    { scope: root, dependencies: [hasCompletedPreloader, reducedMotion], revertOnUpdate: true },
  );
  return (
    <div ref={root}>
      <ServiceDetailLayout
        config={CONTENT}
        renderCategoryEmblem={(id) => <ServicePhoto id={THUMBNAILS[id]} decorative />}
        capabilitiesIllustration={
          <figure className="pr-cap-figure">
            <div className="pr-cap-frame">
              <ServicePhoto id="PHOTO-PR-CAMERA" />
              <svg viewBox="0 0 480 360" className="pr-cap-paths" fill="none" aria-hidden="true">
                <path
                  className="sdetail-cap-ray"
                  d="M42 70 H160 Q190 70 190 100 V180 H438"
                  stroke="#FF5400"
                  strokeWidth="3"
                />
                <path
                  className="sdetail-cap-ray"
                  d="M42 290 H308 Q338 290 338 260 V226 H438"
                  stroke="#FF5400"
                  strokeWidth="3"
                />
              </svg>
            </div>
            <figcaption className="sdetail-caption">
              Camera preparation on a filming set — illustrative Pexels stock by Maksim Romashkin.
              Not our team, equipment or studio.
            </figcaption>
          </figure>
        }
      />
    </div>
  );
}
import { useRef } from 'react';
import { useGSAP } from '@/animations/core/gsap';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { UpgradedPhotoId } from '@/types/media';
