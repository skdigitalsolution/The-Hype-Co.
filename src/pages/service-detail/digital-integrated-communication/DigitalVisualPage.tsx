import { ServiceDetailLayout } from '../components/ServiceDetailLayout';
import { ServicePhoto } from '../components/ServicePhoto';
import { CONTENT } from './content';
import { setupDigitalMotion } from './digitalMotion';
import './digital.css';

const THUMBNAILS: Record<string, UpgradedPhotoId> = {
  'digital-integrated-communication-0': 'PHOTO-MEETING-CIRCLE',
  'digital-integrated-communication-1': 'PHOTO-VISUAL-EDITOR',
  'digital-integrated-communication-2': 'PHOTO-CLEAN-BOOTH',
  'digital-integrated-communication-3': 'PHOTO-DIGITAL-WORKSPACE',
};
export function Component() {
  const root = useRef<HTMLDivElement>(null);
  const { hasCompletedPreloader } = useInteraction();
  const reducedMotion = useReducedMotion();
  useGSAP(
    () => {
      if (!root.current) return;
      return setupDigitalMotion({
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
          <figure className="digital-cap-figure">
            <div className="digital-cap-frame">
              <ServicePhoto id="PHOTO-VISUAL-EDITOR" />
              <svg
                viewBox="0 0 480 360"
                className="digital-cap-paths"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="sdetail-cap-ray"
                  d="M38 54 H180 Q210 54 210 84 V170 H442"
                  stroke="#FF5400"
                  strokeWidth="3"
                />
                <path
                  className="sdetail-cap-ray"
                  d="M38 304 H300 Q330 304 330 274 V218 H442"
                  stroke="#FF5400"
                  strokeWidth="3"
                />
              </svg>
            </div>
            <figcaption className="sdetail-caption">
              Visual preparation — illustrative Pexels stock by Ron Lach. Not our team, studio or
              completed work.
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
