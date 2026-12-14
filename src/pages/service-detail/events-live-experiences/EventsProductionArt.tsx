import { RENDER_3D_REGISTRY, getRender3DSrcSet } from '@/data/assets';

/**
 * Photorealistic 3D Stage & Lighting Production Rig visualization for SRV-01 (Events & Live Experiences)
 * layered cleanly with preserved `.sdetail-cap-ray` DrawSVG light beam vectors.
 */
export function EventsProductionArt() {
  const asset = RENDER_3D_REGISTRY['3D-EVENTS-RIG'];

  return (
    <div
      className="sdetail-cap-art"
      style={{ position: 'relative', overflow: 'hidden', borderRadius: '1.25rem' }}
      aria-hidden="true"
    >
      <img
        src={asset.variants[1280].url}
        srcSet={getRender3DSrcSet('3D-EVENTS-RIG')}
        sizes="(max-width: 767px) 92vw, 38vw"
        width={asset.variants[1280].width}
        height={asset.variants[1280].height}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '1.25rem' }}
      />
      <svg
        viewBox="0 0 460 345"
        fill="none"
        aria-hidden="true"
        focusable="false"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.72,
        }}
      >
        <path
          className="sdetail-cap-ray"
          d="M116 92 L78 232"
          stroke="#FF5400"
          strokeWidth="2.2"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        <path
          className="sdetail-cap-ray"
          d="M230 90 L230 232"
          stroke="#FF5400"
          strokeWidth="2.4"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        <path
          className="sdetail-cap-ray"
          d="M344 92 L382 232"
          stroke="#FF5400"
          strokeWidth="2.2"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
