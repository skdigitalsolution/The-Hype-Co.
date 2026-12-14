import type { JSX } from 'react';

/**
 * Conceptual radial brand-activation hub vector illustration rendered in palette tones.
 * Pairs progressive GSAP DrawSVG paths (`.exp-hero-draw`) with a readable 4-zone HTML legend below.
 * Contains zero third-party logos or stock imagery and is disclosed as conceptual artwork.
 */
export function ActivationHeroArt(): JSX.Element {
  return (
    <div className="exp-hero-diagram-wrap">
      <svg
        className="exp-hero-svg"
        viewBox="0 0 1200 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Conceptual orbital brand activation schematic showing a central brand experience core connected to interactive audience touchpoint stations and a public roadshow node"
      >
        <defs>
          <radialGradient id="expCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF5400" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#F9E2E1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FDF8F5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1200" height="620" fill="#FDF8F5" />
        <rect x="44" y="40" width="1112" height="540" rx="22" fill="#F9E2E1" fillOpacity="0.42" />
        <circle cx="600" cy="310" r="245" fill="url(#expCoreGlow)" />

        {/* Subtle editorial frame corners */}
        <g stroke="#000000" strokeWidth="1.5" opacity="0.45">
          <path d="M74 92 L74 68 L98 68" />
          <path d="M1126 92 L1126 68 L1102 68" />
          <path d="M74 528 L74 552 L98 552" />
          <path d="M1126 528 L1126 552 L1102 552" />
        </g>

        {/* Orbital concentric pathways */}
        <ellipse
          className="exp-hero-draw"
          cx="600"
          cy="310"
          rx="420"
          ry="198"
          stroke="#000000"
          strokeWidth="2"
          strokeDasharray="8 8"
        />
        <ellipse
          className="exp-hero-draw"
          cx="600"
          cy="310"
          rx="276"
          ry="136"
          stroke="#FF5400"
          strokeWidth="2.4"
        />

        {/* Swept kinetic connection waves between touchpoints and center hub */}
        <path
          className="exp-hero-draw"
          d="M222 192 C360 156, 444 260, 600 310 C756 360, 840 464, 978 424"
          stroke="#000000"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          className="exp-hero-draw"
          d="M236 432 C384 446, 464 342, 600 310 C736 278, 822 164, 964 196"
          stroke="#FF5400"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Central Brand Experience Core (Zone 01) */}
        <circle
          className="exp-hero-draw"
          cx="600"
          cy="310"
          r="98"
          fill="#000000"
          stroke="#FF5400"
          strokeWidth="4"
        />
        <circle
          className="exp-hero-draw"
          cx="600"
          cy="310"
          r="64"
          fill="#FF5400"
          stroke="#FDF8F5"
          strokeWidth="2.5"
        />
        <polygon points="600,268 634,310 600,352 566,310" fill="#FDF8F5" />
        <circle cx="600" cy="310" r="11" fill="#000000" />

        {/* Touchpoint Station Nodes (Zones 02, 03, 04) */}
        {/* Interactive Product Touchpoint (Top Left) */}
        <g>
          <rect
            className="exp-hero-draw"
            x="148"
            y="138"
            width="148"
            height="104"
            rx="18"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="2.5"
          />
          <rect x="166" y="158" width="112" height="18" rx="9" fill="#F9E2E1" />
          <line
            x1="166"
            y1="194"
            x2="254"
            y2="194"
            stroke="#FF5400"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="166"
            y1="214"
            x2="232"
            y2="214"
            stroke="#000000"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="296" cy="190" r="7" fill="#FF5400" />
        </g>

        {/* Live Crowd Engagement Zone (Top Right) */}
        <g>
          <circle
            className="exp-hero-draw"
            cx="964"
            cy="196"
            r="56"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="2.5"
          />
          <circle cx="964" cy="196" r="32" fill="#F9E2E1" stroke="#FF5400" strokeWidth="2.2" />
          <circle cx="964" cy="196" r="12" fill="#000000" />
          <circle cx="916" cy="166" r="6" fill="#FF5400" />
          <circle cx="1012" cy="166" r="6" fill="#000000" />
          <circle cx="964" cy="242" r="6" fill="#FF5400" />
        </g>

        {/* Promotional Pop-Up Pavilion (Bottom Left) */}
        <g>
          <polygon
            className="exp-hero-draw"
            points="236,374 314,412 236,450 158,412"
            fill="#FF5400"
            stroke="#000000"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="158,412 236,450 236,488 158,450"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="2.2"
          />
          <polygon
            points="314,412 236,450 236,488 314,450"
            fill="#F3E6DE"
            stroke="#000000"
            strokeWidth="2.2"
          />
        </g>

        {/* Roadshow & Multi-Stop Activation Node (Bottom Right) */}
        <g>
          <rect
            className="exp-hero-draw"
            x="906"
            y="376"
            width="148"
            height="96"
            rx="48"
            fill="#000000"
            stroke="#FF5400"
            strokeWidth="2.6"
          />
          <circle cx="952" cy="424" r="14" fill="#FF5400" />
          <line
            x1="978"
            y1="416"
            x2="1028"
            y2="416"
            stroke="#FDF8F5"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="978"
            y1="434"
            x2="1014"
            y2="434"
            stroke="#F8B89B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        {/* Compact Drafting Zone Pills */}
        <g fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="14">
          <rect x="578" y="176" width="44" height="32" rx="16" fill="#000000" />
          <text x="600" y="197" textAnchor="middle" fill="#FDF8F5">
            01
          </text>
          <rect x="198" y="96" width="44" height="32" rx="16" fill="#FF5400" />
          <text x="220" y="117" textAnchor="middle" fill="#000000">
            02
          </text>
          <rect x="942" y="102" width="44" height="32" rx="16" fill="#000000" />
          <text x="964" y="123" textAnchor="middle" fill="#FDF8F5">
            03
          </text>
          <rect x="958" y="486" width="44" height="32" rx="16" fill="#FF5400" />
          <text x="980" y="507" textAnchor="middle" fill="#000000">
            04
          </text>
        </g>
      </svg>

      <ul className="exp-hero-legend" aria-label="Conceptual activation zones">
        <li>
          <span className="exp-legend-badge">01</span>
          <span>Brand Experience Story Core</span>
        </li>
        <li>
          <span className="exp-legend-badge exp-legend-badge-accent">02</span>
          <span>Hands-On Product Touchpoints</span>
        </li>
        <li>
          <span className="exp-legend-badge">03</span>
          <span>On-Ground Audience Engagement</span>
        </li>
        <li>
          <span className="exp-legend-badge exp-legend-badge-accent">04</span>
          <span>Roadshows &amp; Promotional Outposts</span>
        </li>
      </ul>
    </div>
  );
}
