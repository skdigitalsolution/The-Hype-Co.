import type { JSX } from 'react';
import { RENDER_3D_REGISTRY, getRender3DSrcSet } from '@/data/assets';

/**
 * Photorealistic 3D Pentagonal Monolith sculpture layered with subtle `.sdetail-cap-ray` DrawSVG
 * framing markers inside the Experiential Capabilities band.
 */
export function ActivationCapabilityArt(): JSX.Element {
  const asset = RENDER_3D_REGISTRY['3D-EXP-CAPS'];

  return (
    <div
      className="sdetail-cap-art"
      style={{ position: 'relative', overflow: 'hidden', borderRadius: '1.25rem' }}
      aria-hidden="true"
    >
      <img
        src={asset.variants[1280].url}
        srcSet={getRender3DSrcSet('3D-EXP-CAPS')}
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
          opacity: 0.55,
        }}
      >
        <path
          className="sdetail-cap-ray"
          d="M78 412 Q180 448 282 412"
          stroke="#FF5400"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Lightweight accessible (`aria-hidden="true"`) geometric emblems for each documented SRV-03 format.
 */
export function ActivationFormatEmblem({ categoryId }: { categoryId: string }): JSX.Element {
  switch (categoryId) {
    case 'brand-activations':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="1.8" />
          <polygon points="18,10 25,18 18,26 11,18" stroke="#FF5400" strokeWidth="1.8" />
        </svg>
      );
    case 'experiential-installations':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="6" y="8" width="24" height="20" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="18" r="5" stroke="#FF5400" strokeWidth="2" />
        </svg>
      );
    case 'consumer-engagement':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="13" cy="18" r="7" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="23" cy="18" r="7" stroke="#FF5400" strokeWidth="1.8" />
        </svg>
      );
    case 'product-experiences':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <polygon points="18,5 30,12 18,19 6,12" stroke="#FF5400" strokeWidth="1.8" />
          <path d="M6 21L18 28L30 21" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'roadshows-promotions':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M5 24C10 10 26 26 31 12"
            stroke="#FF5400"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="8" cy="24" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="29" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="4" fill="#FF5400" />
          <circle cx="9" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="27" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="29" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}
