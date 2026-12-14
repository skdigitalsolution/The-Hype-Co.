import { RENDER_3D_REGISTRY, UPGRADED_PHOTO_REGISTRY } from '@/data/assets';
import type { PrincipleId } from '../executionContent';

const PRINCIPLE_VISUALS: Record<PrincipleId, { src: string; alt: string }> = {
  creativity: {
    src: RENDER_3D_REGISTRY['3D-EXP-HERO'].variants[480].url,
    alt: 'Conceptual 3D brand-activation installation centerpiece',
  },
  quality: {
    src: RENDER_3D_REGISTRY['3D-EXHIB-EXPLODED'].variants[480].url,
    alt: 'Conceptual 3D modular fabrication & precision structure kit',
  },
  safety: {
    src: UPGRADED_PHOTO_REGISTRY['PHOTO-STAGE-RIG'].variants[480].url,
    alt: 'Backstage production lighting rigging and venue gear checks',
  },
  'timely-delivery': {
    src: UPGRADED_PHOTO_REGISTRY['PHOTO-SEMINAR'].variants[480].url,
    alt: 'Coordinated conference schedule preparation',
  },
  'end-to-end': {
    src: RENDER_3D_REGISTRY['3D-SERVICES-ORBIT'].variants[480].url,
    alt: 'Connected phase track maquette spanning concept to on-site delivery',
  },
};

export function ExecutionIllustration({ id }: { id: PrincipleId }) {
  const item = PRINCIPLE_VISUALS[id];

  return (
    <span className="execution-art" aria-hidden="true">
      <img src={item.src} alt="" width="180" height="180" loading="lazy" decoding="async" />
    </span>
  );
}
