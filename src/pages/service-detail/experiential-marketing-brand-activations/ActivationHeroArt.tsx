import type { JSX } from 'react';
import { RENDER_3D_REGISTRY, getRender3DSrcSet } from '@/data/assets';

/**
 * Photorealistic 3D Brand Activation Hub studio centerpiece layered with subtle GSAP DrawSVG
 * orbital indicators (`.exp-hero-draw`), compact zone pins, and accessible 4-zone HTML legend.
 */
export function ActivationHeroArt(): JSX.Element {
  const asset = RENDER_3D_REGISTRY['3D-EXP-HERO'];

  return (
    <div className="exp-hero-diagram-wrap">
      <div className="exp-hero-canvas">
        <img
          src={asset.variants[1280].url}
          srcSet={getRender3DSrcSet('3D-EXP-HERO')}
          sizes="(max-width: 767px) 94vw, 90vw"
          width={asset.variants[1280].width}
          height={asset.variants[1280].height}
          alt={asset.alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="exp-hero-render-img"
        />

        <svg
          className="exp-hero-overlay-svg"
          viewBox="0 0 1200 675"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <g stroke="#000000" strokeWidth="1.6" opacity="0.42">
            <path className="exp-hero-draw" d="M56 96 L56 56 L96 56" />
            <path className="exp-hero-draw" d="M1144 96 L1144 56 L1104 56" />
            <path className="exp-hero-draw" d="M56 579 L56 619 L96 619" />
            <path className="exp-hero-draw" d="M1144 579 L1144 619 L1104 619" />
          </g>

          <g stroke="#000000" strokeWidth="1.6">
            <line className="exp-hero-draw" x1="598" y1="158" x2="598" y2="88" />
            <circle cx="598" cy="158" r="5" fill="#FF5400" />
            <line className="exp-hero-draw" x1="296" y1="226" x2="184" y2="146" />
            <circle cx="296" cy="226" r="5" fill="#FF5400" />
            <line className="exp-hero-draw" x1="286" y1="450" x2="164" y2="528" />
            <circle cx="286" cy="450" r="5" fill="#FF5400" />
            <line className="exp-hero-draw" x1="896" y1="454" x2="1032" y2="532" />
            <circle cx="896" cy="454" r="5" fill="#FF5400" />
          </g>

          <g fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="14">
            <rect x="576" y="54" width="44" height="32" rx="16" fill="#000000" />
            <text x="598" y="75" textAnchor="middle" fill="#FDF8F5">
              01
            </text>
            <rect x="136" y="118" width="44" height="32" rx="16" fill="#FF5400" />
            <text x="158" y="139" textAnchor="middle" fill="#000000">
              02
            </text>
            <rect x="116" y="520" width="44" height="32" rx="16" fill="#000000" />
            <text x="138" y="541" textAnchor="middle" fill="#FDF8F5">
              03
            </text>
            <rect x="1036" y="516" width="44" height="32" rx="16" fill="#FF5400" />
            <text x="1058" y="537" textAnchor="middle" fill="#000000">
              04
            </text>
          </g>
        </svg>
      </div>

      <ul className="exp-hero-legend" aria-label="Conceptual activation zones">
        <li>
          <span className="exp-legend-badge">01</span>
          <span>Brand Experience Story Hub</span>
        </li>
        <li>
          <span className="exp-legend-badge exp-legend-badge-accent">02</span>
          <span>Blush Product Touchpoints</span>
        </li>
        <li>
          <span className="exp-legend-badge">03</span>
          <span>Illuminated Demo Counter</span>
        </li>
        <li>
          <span className="exp-legend-badge exp-legend-badge-accent">04</span>
          <span>Roadshow &amp; Outpost Module</span>
        </li>
      </ul>
    </div>
  );
}
