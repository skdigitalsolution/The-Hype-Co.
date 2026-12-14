interface ServicesHeroArtProps {
  className?: string;
}

/**
 * Original Services Overview hero graphic inspired by editorial engineering diagrams:
 * concentric orbital stage rings and live cue nodes in #F9E2E1, #FF5400 and #000000.
 */
export function ServicesHeroArt({ className }: ServicesHeroArtProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 260"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="10"
        y="18"
        width="400"
        height="224"
        rx="28"
        fill="var(--color-brand-cream-secondary)"
        stroke="#000000"
        strokeWidth="2.4"
      />
      <path
        className="services-hero-orbit"
        d="M58 178 C 110 54, 210 54, 250 130 S 334 206, 366 86"
        stroke="#FF5400"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="58" cy="178" r="22" fill="#F9E2E1" stroke="#000000" strokeWidth="2.4" />
      <circle cx="58" cy="178" r="8" fill="#FF5400" />
      <circle cx="158" cy="84" r="28" fill="#FF5400" stroke="#000000" strokeWidth="2.4" />
      <path
        d="M148 84 L156 92 L170 76"
        stroke="#FDF8F5"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="218"
        y="108"
        width="72"
        height="48"
        rx="12"
        fill="#FDF8F5"
        stroke="#000000"
        strokeWidth="2.4"
      />
      <rect x="230" y="120" width="24" height="24" rx="5" fill="#FF5400" />
      <line x1="262" y1="126" x2="278" y2="126" stroke="#000000" strokeWidth="2.4" />
      <line x1="262" y1="138" x2="274" y2="138" stroke="#000000" strokeWidth="2.4" />
      <circle cx="366" cy="86" r="24" fill="#000000" />
      <circle cx="366" cy="86" r="8" fill="#FF5400" />
      <line
        x1="44"
        y1="214"
        x2="376"
        y2="214"
        stroke="#000000"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
    </svg>
  );
}

/**
 * Original architectural illustration for SRV-02 (Exhibitions, Trade Shows & Conferences):
 * intentionally avoids substituting public street-booth photos as custom exhibition stalls.
 */
export function ServicesExhibitionDiagram({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 480"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="640" height="480" fill="#F3E6DE" />
      <path d="M44 396 H596" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
      {/* Overhead suspended fascia truss */}
      <rect
        x="116"
        y="76"
        width="408"
        height="52"
        rx="14"
        fill="#FF5400"
        stroke="#000000"
        strokeWidth="3"
      />
      <line x1="176" y1="128" x2="176" y2="396" stroke="#000000" strokeWidth="3" />
      <line x1="464" y1="128" x2="464" y2="396" stroke="#000000" strokeWidth="3" />
      {/* Modular exhibition backdrop & illuminated bay */}
      <rect
        x="176"
        y="164"
        width="288"
        height="172"
        rx="10"
        fill="#FDF8F5"
        stroke="#000000"
        strokeWidth="3"
      />
      <rect
        x="208"
        y="194"
        width="104"
        height="112"
        rx="8"
        fill="#F9E2E1"
        stroke="#FF5400"
        strokeWidth="2.5"
      />
      <rect x="336" y="198" width="96" height="16" rx="8" fill="#000000" />
      <rect x="336" y="232" width="76" height="10" rx="5" fill="#FF5400" />
      <rect x="336" y="256" width="88" height="10" rx="5" fill="#F8B89B" />
      {/* Front reception display counter */}
      <rect
        x="236"
        y="324"
        width="168"
        height="72"
        rx="10"
        fill="#000000"
        stroke="#000000"
        strokeWidth="3"
      />
      <rect x="258" y="346" width="52" height="14" rx="7" fill="#FF5400" />
      <circle cx="496" cy="348" r="24" fill="#F9E2E1" stroke="#000000" strokeWidth="2.6" />
      <circle cx="496" cy="348" r="8" fill="#FF5400" />
      <circle cx="144" cy="348" r="24" fill="#F9E2E1" stroke="#000000" strokeWidth="2.6" />
      <circle cx="144" cy="348" r="8" fill="#000000" />
    </svg>
  );
}
