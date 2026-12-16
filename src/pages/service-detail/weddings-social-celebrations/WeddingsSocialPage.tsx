import { ServiceDetailLayout } from '../components/ServiceDetailLayout';
import { ServicePhoto } from '../components/ServicePhoto';
import { useRef } from 'react';
import { useGSAP } from '@/animations/core/gsap';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { UpgradedPhotoId } from '@/types/media';
import { setupWeddingsMotion } from './weddingsMotion';
import './weddings.css';
import { CONTENT } from './content';
const CATEGORY_PHOTOS: Record<string, UpgradedPhotoId> = {
  'wedding-celebrations': 'PHOTO-WEDDING-MANDAP',
  'social-celebrations': 'PHOTO-WEDDING-TABLE',
  'celebration-design': 'PHOTO-WEDDING-FLORALS',
  'celebration-production': 'PHOTO-WEDDING-PREP',
};
export function Component() {
  const root = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { hasCompletedPreloader } = useInteraction();
  useGSAP(
    () => {
      if (!root.current) return;
      return setupWeddingsMotion(root.current, reducedMotion, hasCompletedPreloader);
    },
    { scope: root, dependencies: [reducedMotion, hasCompletedPreloader], revertOnUpdate: true },
  );
  return (
    <div ref={root}>
      <ServiceDetailLayout
        config={CONTENT}
        renderCategoryEmblem={(category) => (
          <ServicePhoto id={CATEGORY_PHOTOS[category]} decorative />
        )}
        capabilitiesIllustration={
          <figure className="weddings-detail-photo">
            <ServicePhoto id="PHOTO-WEDDING-FLORALS" />
            <svg viewBox="0 0 500 90" fill="none" aria-hidden="true">
              <path className="sdetail-cap-ray" d="M50 20L50 50L170 50M450 20L450 50L330 50" />
            </svg>
            <figcaption className="sdetail-caption">
              Illustrative finished reception setting — floral detail and table presentation.
            </figcaption>
          </figure>
        }
      />
    </div>
  );
}
