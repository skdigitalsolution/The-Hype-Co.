import type { JSX } from 'react';
import { RENDER_3D_REGISTRY, getRender3DSrcSet } from '@/data/assets';

/**
 * Conceptual 3D architectural exhibition pavilion render paired with lightweight drafting
 * overlay guides (`.exhib-hero-draw`), compact zone pins (`01–04`), and HTML callout legend.
 * Explicitly disclosed in Hero figcaption as conceptual visualization, not completed client work.
 */
export function ExhibitionHeroArt(): JSX.Element {
  const asset = RENDER_3D_REGISTRY['3D-EXHIB-HERO'];

  return (
    <div className="exhib-hero-diagram-wrap">
      <div className="exhib-hero-canvas">
        <img
          src={asset.variants[1280].url}
          srcSet={getRender3DSrcSet('3D-EXHIB-HERO')}
          sizes="(max-width: 767px) 94vw, 90vw"
          width={asset.variants[1280].width}
          height={asset.variants[1280].height}
          alt={asset.alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="exhib-hero-render-img"
        />

        <svg
          className="exhib-hero-overlay-svg"
          viewBox="0 0 1200 675"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          {/* Architectural drafting frame corners */}
          <g stroke="#000000" strokeWidth="1.6" opacity="0.45">
            <path className="exhib-hero-draw" d="M56 96 L56 56 L96 56" />
            <path className="exhib-hero-draw" d="M1144 96 L1144 56 L1104 56" />
            <path className="exhib-hero-draw" d="M56 579 L56 619 L96 619" />
            <path className="exhib-hero-draw" d="M1144 579 L1144 619 L1104 619" />
          </g>

          {/* Architectural zone callout leaders pointing to actual 3D pavilion zones */}
          <g stroke="#000000" strokeWidth="1.6">
            <line className="exhib-hero-draw" x1="590" y1="138" x2="218" y2="96" />
            <circle cx="590" cy="138" r="5" fill="#FF5400" />
            <line className="exhib-hero-draw" x1="870" y1="294" x2="1030" y2="210" />
            <circle cx="870" cy="294" r="5" fill="#FF5400" />
            <line className="exhib-hero-draw" x1="340" y1="455" x2="165" y2="495" />
            <circle cx="340" cy="455" r="5" fill="#FF5400" />
            <line className="exhib-hero-draw" x1="785" y1="538" x2="995" y2="555" />
            <circle cx="785" cy="538" r="5" fill="#FF5400" />
          </g>

          <g fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="14">
            <rect x="170" y="78" width="44" height="32" rx="16" fill="#000000" />
            <text x="192" y="99" textAnchor="middle" fill="#FDF8F5">
              01
            </text>
            <rect x="1034" y="192" width="44" height="32" rx="16" fill="#000000" />
            <text x="1056" y="213" textAnchor="middle" fill="#FDF8F5">
              02
            </text>
            <rect x="118" y="479" width="44" height="32" rx="16" fill="#FF5400" />
            <text x="140" y="500" textAnchor="middle" fill="#000000">
              03
            </text>
            <rect x="998" y="539" width="44" height="32" rx="16" fill="#FF5400" />
            <text x="1020" y="560" textAnchor="middle" fill="#000000">
              04
            </text>
          </g>
        </svg>
      </div>

      <ul className="exhib-hero-legend" aria-label="Conceptual pavilion zones">
        <li>
          <span className="exhib-legend-badge">01</span>
          <span>Overhead Fascia &amp; Light Cove</span>
        </li>
        <li>
          <span className="exhib-legend-badge">02</span>
          <span>Acoustic Slatted Display Wall</span>
        </li>
        <li>
          <span className="exhib-legend-badge exhib-legend-badge-accent">03</span>
          <span>Branded Front Reception Counter</span>
        </li>
        <li>
          <span className="exhib-legend-badge exhib-legend-badge-accent">04</span>
          <span>Raised Oak &amp; Aluminum Platform</span>
        </li>
      </ul>
    </div>
  );
}
