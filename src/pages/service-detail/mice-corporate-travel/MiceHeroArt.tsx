import type { JSX } from 'react';
import { RENDER_3D_REGISTRY, getRender3DSrcSet } from '@/data/assets';

/**
 * Photorealistic 3D MICE & Corporate Journey hero render (`3D-MICE-HERO`) layered with subtle
 * GSAP DrawSVG coordinate framing paths (`.mice-hero-draw`) and a 4-point zone legend.
 */
export function MiceHeroArt(): JSX.Element {
  const asset = RENDER_3D_REGISTRY['3D-MICE-HERO'];

  return (
    <div className="mice-hero-diagram-wrap">
      <div className="mice-hero-canvas">
        <img
          src={asset.variants[1280].url}
          srcSet={getRender3DSrcSet('3D-MICE-HERO')}
          sizes="(max-width: 767px) 94vw, 90vw"
          width={asset.variants[1280].width}
          height={asset.variants[1280].height}
          alt={asset.alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="mice-hero-render-img"
        />

        <svg
          className="mice-hero-overlay-svg"
          viewBox="0 0 1200 675"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <g stroke="#000000" strokeWidth="1.6" opacity="0.4">
            <path className="mice-hero-draw" d="M56 96 L56 56 L96 56" />
            <path className="mice-hero-draw" d="M1144 96 L1144 56 L1104 56" />
            <path className="mice-hero-draw" d="M56 579 L56 619 L96 619" />
            <path className="mice-hero-draw" d="M1144 579 L1144 619 L1104 619" />
          </g>

          <g stroke="#000000" strokeWidth="1.6">
            <line className="mice-hero-draw" x1="598" y1="158" x2="598" y2="86" />
            <circle cx="598" cy="158" r="5" fill="#FF5400" />

            <line className="mice-hero-draw" x1="825" y1="215" x2="965" y2="146" />
            <circle cx="825" cy="215" r="5" fill="#FF5400" />

            <line className="mice-hero-draw" x1="812" y1="472" x2="972" y2="532" />
            <circle cx="812" cy="472" r="5" fill="#FF5400" />

            <line className="mice-hero-draw" x1="340" y1="452" x2="188" y2="528" />
            <circle cx="340" cy="452" r="5" fill="#FF5400" />
          </g>

          <g fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="14">
            <rect x="576" y="52" width="44" height="32" rx="16" fill="#000000" />
            <text x="598" y="73" textAnchor="middle" fill="#FDF8F5">
              01
            </text>

            <rect x="968" y="122" width="44" height="32" rx="16" fill="#FF5400" />
            <text x="990" y="143" textAnchor="middle" fill="#000000">
              02
            </text>

            <rect x="976" y="516" width="44" height="32" rx="16" fill="#000000" />
            <text x="998" y="537" textAnchor="middle" fill="#FDF8F5">
              03
            </text>

            <rect x="138" y="514" width="44" height="32" rx="16" fill="#FF5400" />
            <text x="160" y="535" textAnchor="middle" fill="#000000">
              04
            </text>
          </g>
        </svg>
      </div>

      <ul className="mice-hero-legend" aria-label="Conceptual MICE programme components">
        <li>
          <span className="mice-legend-badge">01</span>
          <span>Connected Business Frame</span>
        </li>
        <li>
          <span className="mice-legend-badge mice-legend-badge-accent">02</span>
          <span>Orbital Programme Route</span>
        </li>
        <li>
          <span className="mice-legend-badge">03</span>
          <span>Executive Schedule Folio</span>
        </li>
        <li>
          <span className="mice-legend-badge mice-legend-badge-accent">04</span>
          <span>Grounded Venue Plinth</span>
        </li>
      </ul>
    </div>
  );
}
