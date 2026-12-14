import type { JSX } from 'react';
import { RENDER_3D_REGISTRY, getRender3DSrcSet } from '@/data/assets';

/**
 * Photorealistic 3D Exploded Modular Display Stack paired cleanly with subtle DrawSVG guide lines
 * inside the Exhibition Capabilities band.
 */
export function ExhibitionDisplayArt(): JSX.Element {
  const asset = RENDER_3D_REGISTRY['3D-EXHIB-EXPLODED'];

  return (
    <div
      className="sdetail-cap-art"
      style={{ position: 'relative', overflow: 'hidden', borderRadius: '1.25rem' }}
      aria-hidden="true"
    >
      <img
        src={asset.variants[1280].url}
        srcSet={getRender3DSrcSet('3D-EXHIB-EXPLODED')}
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
        <line
          className="sdetail-cap-ray"
          x1="46"
          y1="88"
          x2="46"
          y2="392"
          stroke="#FF5400"
          strokeWidth="1.6"
          strokeDasharray="5 5"
        />
        <line
          className="sdetail-cap-ray"
          x1="314"
          y1="88"
          x2="314"
          y2="392"
          stroke="#F8B89B"
          strokeWidth="1.6"
          strokeDasharray="5 5"
        />
      </svg>
    </div>
  );
}

/**
 * Lightweight architectural line emblem paired beside each exhibition category number (`01`..`06`).
 */
export function ExhibitionCategoryEmblem({ categoryId }: { categoryId: string }): JSX.Element {
  switch (categoryId) {
    case 'custom-exhibition-stalls':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <polygon points="18,4 32,11 18,18 4,11" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 11V25L18 32L32 25V11" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'modular-exhibition-systems':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="5" y="6" width="11" height="11" stroke="currentColor" strokeWidth="1.8" />
          <rect x="20" y="6" width="11" height="11" stroke="#FF5400" strokeWidth="1.8" />
          <rect x="5" y="21" width="26" height="9" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'pavilions-reception-counters':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M6 14L18 7L30 14" stroke="#FF5400" strokeWidth="2" />
          <rect x="8" y="20" width="20" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'trade-fair-conference-coordination':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="5" y="7" width="26" height="22" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5 17H21M18 17V29" stroke="#FF5400" strokeWidth="1.8" />
        </svg>
      );
    case 'display-backlit-signage':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="8" y="6" width="20" height="24" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <line x1="12" y1="13" x2="24" y2="13" stroke="#FF5400" strokeWidth="2.2" />
          <line x1="12" y1="19" x2="21" y2="19" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="1.8" />
          <path d="M18 10V18L24 21" stroke="#FF5400" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
