import type { JSX } from 'react';
import {
  RENDER_3D_REGISTRY,
  UPGRADED_PHOTO_REGISTRY,
  getRender3DSrcSet,
  getUpgradedPhotoSrcSet,
} from '@/data/assets';
import type { UpgradedPhotoId } from '@/types/media';

/**
 * Photorealistic 3D architectural conference amphitheater stack (`3D-MICE-CAPS`)
 * layered with subtle `.sdetail-cap-ray` DrawSVG light arc in Beyond the Boardroom.
 */
export function MiceCapabilityArt(): JSX.Element {
  const asset = RENDER_3D_REGISTRY['3D-MICE-CAPS'];

  return (
    <div
      className="sdetail-cap-art"
      style={{ position: 'relative', overflow: 'hidden', borderRadius: '1.25rem' }}
      aria-hidden="true"
    >
      <img
        src={asset.variants[1280].url}
        srcSet={getRender3DSrcSet('3D-MICE-CAPS')}
        sizes="(max-width: 767px) 92vw, 36vw"
        width={asset.variants[1280].width}
        height={asset.variants[1280].height}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '1.25rem' }}
      />
      <svg
        viewBox="0 0 360 480"
        fill="none"
        aria-hidden="true"
        focusable="false"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.65,
        }}
      >
        <path
          className="sdetail-cap-ray"
          d="M74 118 Q180 76 286 118"
          stroke="#FF5400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

const FORMAT_THUMB_MAP: Record<string, UpgradedPhotoId> = {
  'mice-meetings': 'PHOTO-MEETING-CIRCLE',
  'mice-incentives': 'PHOTO-BANQUET',
  'mice-conferences': 'PHOTO-CONF-SEATING',
  'mice-exhibitions': 'PHOTO-CLEAN-BOOTH',
};

/**
 * Real unbranded event-environment thumbnail rendered cleanly beside each M-I-C-E letter form.
 */
export function MiceFormatThumb({ categoryId }: { categoryId: string }): JSX.Element {
  const photoId = FORMAT_THUMB_MAP[categoryId] ?? 'PHOTO-MEETING-CIRCLE';
  const photo = UPGRADED_PHOTO_REGISTRY[photoId];

  return (
    <img
      src={photo.variants[480].url}
      srcSet={getUpgradedPhotoSrcSet(photoId)}
      sizes="72px"
      width={photo.variants[480].width}
      height={photo.variants[480].height}
      alt=""
      loading="lazy"
      decoding="async"
      className="mice-cat-thumb"
    />
  );
}
