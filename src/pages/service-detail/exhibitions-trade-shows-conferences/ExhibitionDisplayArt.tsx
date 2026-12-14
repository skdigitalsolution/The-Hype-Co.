import type { JSX } from 'react';

/**
 * Exploded conceptual exhibition display-system schematic placed inside the Dark Capabilities Band.
 * Uses `.sdetail-cap-ray` paths animated progressively via GSAP DrawSVGPlugin in shared motion orchestrator.
 */
export function ExhibitionDisplayArt(): JSX.Element {
  return (
    <div className="sdetail-cap-art" aria-hidden="true">
      <svg viewBox="0 0 360 440" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background drafting rings */}
        <circle cx="180" cy="220" r="144" stroke="#2c2725" strokeWidth="1.2" />
        <circle cx="180" cy="220" r="98" stroke="#3c3532" strokeWidth="1.2" strokeDasharray="4 6" />

        {/* Exploded overhead fascia header */}
        <polygon
          className="sdetail-cap-ray"
          points="70,84 180,46 290,84 180,122"
          stroke="#FF5400"
          strokeWidth="2.4"
          fill="#1b1817"
        />
        <line
          className="sdetail-cap-ray"
          x1="180"
          y1="46"
          x2="180"
          y2="18"
          stroke="#F8B89B"
          strokeWidth="2"
        />

        {/* Exploded backlit graphic lightbox plane */}
        <polygon
          className="sdetail-cap-ray"
          points="86,162 180,128 274,162 180,196"
          stroke="#FDF8F5"
          strokeWidth="2.2"
          fill="#261b18"
        />
        <line
          className="sdetail-cap-ray"
          x1="126"
          y1="162"
          x2="234"
          y2="162"
          stroke="#FF5400"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Exploded vertical truss & structural frame guides */}
        <line
          className="sdetail-cap-ray"
          x1="86"
          y1="84"
          x2="86"
          y2="338"
          stroke="#F8B89B"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <line
          className="sdetail-cap-ray"
          x1="274"
          y1="84"
          x2="274"
          y2="338"
          stroke="#F8B89B"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />

        {/* Exploded modular display counter */}
        <polygon
          className="sdetail-cap-ray"
          points="108,246 180,218 252,246 180,274"
          stroke="#FF5400"
          strokeWidth="2.2"
          fill="#161413"
        />
        <polygon
          className="sdetail-cap-ray"
          points="108,246 180,274 180,308 108,280"
          stroke="#FDF8F5"
          strokeWidth="2"
        />
        <polygon
          className="sdetail-cap-ray"
          points="252,246 180,274 180,308 252,280"
          stroke="#FDF8F5"
          strokeWidth="2"
        />

        {/* Exploded base exhibition floor plinth */}
        <polygon
          className="sdetail-cap-ray"
          points="54,344 180,298 306,344 180,390"
          stroke="#FF5400"
          strokeWidth="2.6"
          fill="#1f1411"
        />

        {/* Index anchors */}
        <circle cx="180" cy="84" r="5" fill="#FF5400" />
        <circle cx="180" cy="162" r="5" fill="#FDF8F5" />
        <circle cx="180" cy="246" r="5" fill="#FF5400" />
        <circle cx="180" cy="344" r="5" fill="#FF5400" />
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
