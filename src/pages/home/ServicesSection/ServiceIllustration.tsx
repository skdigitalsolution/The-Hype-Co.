import {
  IMAGE_REGISTRY,
  RENDER_3D_REGISTRY,
  UPGRADED_PHOTO_REGISTRY,
  VIDEO_REGISTRY,
} from '@/data/assets';
import type { ServiceIllustrationKind } from '../servicesContent';

interface ServiceIllustrationProps {
  kind: ServiceIllustrationKind;
}

const NODE_VISUAL_SOURCES: Record<ServiceIllustrationKind, { src: string; isDarkTone?: boolean }> =
  {
    events: { src: RENDER_3D_REGISTRY['3D-EVENTS-RIG'].variants[480].url, isDarkTone: true },
    exhibitions: { src: UPGRADED_PHOTO_REGISTRY['PHOTO-EXHIBITION-HALL'].variants[480].url },
    activations: { src: UPGRADED_PHOTO_REGISTRY['PHOTO-PARTICIPATION'].variants[480].url },
    mice: { src: UPGRADED_PHOTO_REGISTRY['PHOTO-CONF-HALL'].variants[480].url, isDarkTone: true },
    weddings: { src: IMAGE_REGISTRY['IMG-03'].variants[480].url },
    sports: { src: VIDEO_REGISTRY['VID-08'].posterUrl, isDarkTone: true },
    digital: { src: VIDEO_REGISTRY['VID-07'].posterUrl, isDarkTone: true },
    pr: { src: UPGRADED_PHOTO_REGISTRY['PHOTO-PRESS'].variants[480].url },
  };

/**
 * Tactile photographic & 3D sculptural miniature medallions rendered cleanly inside
 * each `.home-services-badge` node along the animated S-curve ribbon.
 */
export function ServiceIllustration({ kind }: ServiceIllustrationProps) {
  const { src, isDarkTone } = NODE_VISUAL_SOURCES[kind];

  return (
    <span className={`home-services-emblem${isDarkTone ? ' is-dark-tone' : ''}`} aria-hidden="true">
      <img src={src} alt="" width="64" height="64" loading="lazy" decoding="async" />
    </span>
  );
}
