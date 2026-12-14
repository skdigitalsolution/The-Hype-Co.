import type { JSX } from 'react';

/**
 * Conceptual axonometric exhibition pavilion schematic rendered cleanly in brand tones.
 * Paired with an explicit conceptual diagram disclosure in the hero figure caption.
 * Uses pure inline vector paths paired with GSAP DrawSVG (.exhib-hero-draw) on mount.
 */
export function ExhibitionHeroArt(): JSX.Element {
  return (
    <div className="exhib-hero-diagram-wrap">
      <svg
        className="exhib-hero-svg"
        viewBox="0 0 1200 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Conceptual isometric exhibition stall layout showing backlit display wall, modular plinth counters, overhead branding fascia, and floor platform"
      >
        <defs>
          <pattern id="exhibGridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="#e2d1c7" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Architectural drafting backdrop & subtle isometric floor grid */}
        <rect width="1200" height="620" fill="#FDF8F5" />
        <rect x="44" y="40" width="1112" height="540" rx="18" fill="#F9E2E1" fillOpacity="0.45" />
        <rect
          x="44"
          y="40"
          width="1112"
          height="540"
          rx="18"
          fill="url(#exhibGridPattern)"
          opacity="0.55"
        />

        {/* Architectural scale corner ticks */}
        <g stroke="#000000" strokeWidth="1.5" opacity="0.5">
          <path d="M72 90 L72 68 L94 68" />
          <path d="M1128 90 L1128 68 L1106 68" />
          <path d="M72 530 L72 552 L94 552" />
          <path d="M1128 530 L1128 552 L1106 552" />
        </g>

        {/* Raised isometric exhibition floor plinth */}
        <polygon
          className="exhib-hero-draw"
          points="600,486 248,376 600,264 952,376"
          fill="#F3E6DE"
          stroke="#000000"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon
          points="248,376 600,486 600,506 248,396"
          fill="#E3CEC2"
          stroke="#000000"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="952,376 600,486 600,506 952,396"
          fill="#D4BCB0"
          stroke="#000000"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Floor zoning lines */}
        <path
          className="exhib-hero-draw"
          d="M424 320 L776 432 M424 432 L776 320"
          stroke="#FF5400"
          strokeWidth="1.6"
          strokeDasharray="6 6"
        />

        {/* Left custom feature backdrop wall + backlit panel */}
        <polygon
          className="exhib-hero-draw"
          points="324,352 324,180 600,94 600,266"
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <polygon
          className="exhib-hero-draw"
          points="356,318 356,204 568,138 568,252"
          fill="#F9E2E1"
          stroke="#FF5400"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Backlit illumination bars inside feature display */}
        <line
          className="exhib-hero-draw"
          x1="382"
          y1="230"
          x2="542"
          y2="180"
          stroke="#FF5400"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <line
          className="exhib-hero-draw"
          x1="382"
          y1="258"
          x2="514"
          y2="216"
          stroke="#000000"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Right modular display wing + shelving niches */}
        <polygon
          className="exhib-hero-draw"
          points="600,266 600,94 848,172 848,344"
          fill="#FDF8F5"
          stroke="#000000"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <polygon
          className="exhib-hero-draw"
          points="638,242 638,150 718,175 718,268"
          fill="#FF5400"
          fillOpacity="0.16"
          stroke="#FF5400"
          strokeWidth="2"
        />
        <polygon
          className="exhib-hero-draw"
          points="742,276 742,184 818,208 818,300"
          fill="#FF5400"
          fillOpacity="0.16"
          stroke="#FF5400"
          strokeWidth="2"
        />

        {/* Overhead fascia & branding header ring */}
        <polygon
          className="exhib-hero-draw"
          points="324,180 600,94 848,172 572,258"
          fill="#000000"
          fillOpacity="0.92"
          stroke="#000000"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon
          points="366,174 600,104 806,169 572,239"
          fill="none"
          stroke="#FF5400"
          strokeWidth="2.4"
        />

        {/* Vertical structural corner columns */}
        <line
          className="exhib-hero-draw"
          x1="324"
          y1="180"
          x2="324"
          y2="352"
          stroke="#FF5400"
          strokeWidth="4"
        />
        <line
          className="exhib-hero-draw"
          x1="848"
          y1="172"
          x2="848"
          y2="344"
          stroke="#FF5400"
          strokeWidth="4"
        />

        {/* Front Reception & Display Counter */}
        <polygon
          className="exhib-hero-draw"
          points="564,432 454,398 524,376 634,410"
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          className="exhib-hero-draw"
          points="454,398 564,432 564,474 454,440"
          fill="#FF5400"
          stroke="#000000"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="564,432 634,410 634,452 564,474"
          fill="#000000"
          stroke="#000000"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Modular Kiosk / Consultation Plinth (right foreground) */}
        <polygon
          className="exhib-hero-draw"
          points="734,396 672,377 716,363 778,382"
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="2.2"
        />
        <polygon
          points="672,377 734,396 734,436 672,417"
          fill="#F9E2E1"
          stroke="#000000"
          strokeWidth="2.2"
        />
        <polygon
          points="734,396 778,382 778,422 734,436"
          fill="#E3CEC2"
          stroke="#000000"
          strokeWidth="2.2"
        />

        {/* Leader pointer dots for architectural zoning clarity */}
        <g stroke="#000000" strokeWidth="1.5">
          <line className="exhib-hero-draw" x1="468" y1="138" x2="220" y2="108" />
          <circle cx="468" cy="138" r="4.5" fill="#FF5400" />
          <line className="exhib-hero-draw" x1="802" y1="226" x2="980" y2="188" />
          <circle cx="802" cy="226" r="4.5" fill="#FF5400" />
          <line className="exhib-hero-draw" x1="488" y1="422" x2="246" y2="468" />
          <circle cx="488" cy="422" r="4.5" fill="#FF5400" />
          <line className="exhib-hero-draw" x1="824" y1="416" x2="984" y2="452" />
          <circle cx="824" cy="416" r="4.5" fill="#FF5400" />
        </g>

        {/* Crisp drafting index callouts (compact numbers in SVG, readable labels below in HTML) */}
        <g fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="14">
          <rect x="172" y="90" width="44" height="32" rx="16" fill="#000000" />
          <text x="194" y="111" textAnchor="middle" fill="#FDF8F5">
            01
          </text>
          <rect x="984" y="170" width="44" height="32" rx="16" fill="#000000" />
          <text x="1006" y="191" textAnchor="middle" fill="#FDF8F5">
            02
          </text>
          <rect x="198" y="452" width="44" height="32" rx="16" fill="#FF5400" />
          <text x="220" y="473" textAnchor="middle" fill="#000000">
            03
          </text>
          <rect x="988" y="436" width="44" height="32" rx="16" fill="#FF5400" />
          <text x="1010" y="457" textAnchor="middle" fill="#000000">
            04
          </text>
        </g>
      </svg>

      {/* Accessible HTML architectural callout legend so 320px–1920px readers always have crisp contrast & zero truncation */}
      <ul className="exhib-hero-legend" aria-label="Conceptual pavilion zones">
        <li>
          <span className="exhib-legend-badge">01</span>
          <span>Overhead Fascia &amp; Backlit Feature Wall</span>
        </li>
        <li>
          <span className="exhib-legend-badge">02</span>
          <span>Modular Display &amp; Signage Wing</span>
        </li>
        <li>
          <span className="exhib-legend-badge exhib-legend-badge-accent">03</span>
          <span>Branded Reception Counter</span>
        </li>
        <li>
          <span className="exhib-legend-badge exhib-legend-badge-accent">04</span>
          <span>Raised Isometric Floor Platform</span>
        </li>
      </ul>
    </div>
  );
}
