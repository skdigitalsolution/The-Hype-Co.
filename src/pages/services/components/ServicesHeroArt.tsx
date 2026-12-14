import { RENDER_3D_REGISTRY, getRender3DSrcSet } from '@/data/assets';

interface ServicesHeroArtProps {
  className?: string;
}

/**
 * Photorealistic 3D architectural scale maquette paired with preserved GSAP orbit motion hook.
 */
export function ServicesHeroArt({ className }: ServicesHeroArtProps) {
  const asset = RENDER_3D_REGISTRY['3D-SERVICES-ORBIT'];

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '1.25rem',
        border: '1px solid var(--color-border-subtle)',
      }}
    >
      <img
        src={asset.variants[768].url}
        srcSet={getRender3DSrcSet('3D-SERVICES-ORBIT')}
        sizes="(max-width: 767px) 92vw, 28vw"
        width={asset.variants[768].width}
        height={asset.variants[768].height}
        alt={asset.alt}
        loading="eager"
        decoding="async"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      />
      <svg
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
        focusable="false"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.42,
        }}
      >
        <path
          className="services-hero-orbit"
          d="M36 184 C 120 44, 240 52, 260 128 S 350 202, 396 86"
          stroke="#FF5400"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Photorealistic 3D architectural pavilion visualization for SRV-02 on Services Overview:
 * intentionally avoids substituting public street-booth photos as custom trade-show booths.
 */
export function ServicesExhibitionDiagram({ className }: { className?: string }) {
  const asset = RENDER_3D_REGISTRY['3D-EXHIB-HERO'];

  return (
    <img
      className={className}
      src={asset.variants[1280].url}
      srcSet={getRender3DSrcSet('3D-EXHIB-HERO')}
      sizes="(max-width: 767px) 94vw, 46vw"
      width={asset.variants[1280].width}
      height={asset.variants[1280].height}
      alt={asset.alt}
      loading="lazy"
      decoding="async"
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
    />
  );
}
