import type { JSX } from 'react';

/**
 * Conceptual pentagonal activation ecosystem diagram rendered inside Dark Capabilities Band.
 * Uses `.sdetail-cap-ray` classes picked up cleanly by shared `setupServiceDetailMotion` DrawSVGPlugin.
 */
export function ActivationCapabilityArt(): JSX.Element {
  return (
    <div className="sdetail-cap-art" aria-hidden="true">
      <svg viewBox="0 0 360 440" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="180" cy="220" r="144" stroke="#2c2725" strokeWidth="1.2" />
        <circle cx="180" cy="220" r="96" stroke="#3d3531" strokeWidth="1.2" strokeDasharray="4 6" />

        {/* Pentagon linking activation disciplines */}
        <polygon
          className="sdetail-cap-ray"
          points="180,68 308,162 260,316 100,316 52,162"
          stroke="#FF5400"
          strokeWidth="2.4"
          fill="#1b1513"
        />

        {/* Intersecting internal brand links */}
        <line
          className="sdetail-cap-ray"
          x1="180"
          y1="68"
          x2="100"
          y2="316"
          stroke="#F8B89B"
          strokeWidth="1.4"
        />
        <line
          className="sdetail-cap-ray"
          x1="180"
          y1="68"
          x2="260"
          y2="316"
          stroke="#F8B89B"
          strokeWidth="1.4"
        />
        <line
          className="sdetail-cap-ray"
          x1="52"
          y1="162"
          x2="308"
          y2="162"
          stroke="#FDF8F5"
          strokeWidth="1.6"
        />
        <line
          className="sdetail-cap-ray"
          x1="52"
          y1="162"
          x2="260"
          y2="316"
          stroke="#FDF8F5"
          strokeWidth="1.4"
        />
        <line
          className="sdetail-cap-ray"
          x1="308"
          y1="162"
          x2="100"
          y2="316"
          stroke="#FDF8F5"
          strokeWidth="1.4"
        />

        {/* Central experience anchor */}
        <circle
          className="sdetail-cap-ray"
          cx="180"
          cy="214"
          r="32"
          fill="#FF5400"
          stroke="#FDF8F5"
          strokeWidth="2.4"
        />
        <circle cx="180" cy="214" r="10" fill="#000000" />

        {/* Perimeter node anchors */}
        <circle cx="180" cy="68" r="7" fill="#FDF8F5" />
        <circle cx="308" cy="162" r="7" fill="#FF5400" />
        <circle cx="260" cy="316" r="7" fill="#FDF8F5" />
        <circle cx="100" cy="316" r="7" fill="#FF5400" />
        <circle cx="52" cy="162" r="7" fill="#FDF8F5" />

        {/* Lower base arc anchor */}
        <path
          className="sdetail-cap-ray"
          d="M78 368 Q180 412 282 368"
          stroke="#FF5400"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Lightweight accessible (`aria-hidden="true"`) geometric emblems for each documented SRV-03 format.
 */
export function ActivationFormatEmblem({ categoryId }: { categoryId: string }): JSX.Element {
  switch (categoryId) {
    case 'brand-activations':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="12" stroke="currentColor" strokeWidth="1.8" />
          <polygon points="18,10 25,18 18,26 11,18" stroke="#FF5400" strokeWidth="1.8" />
        </svg>
      );
    case 'experiential-installations':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="6" y="8" width="24" height="20" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="18" r="5" stroke="#FF5400" strokeWidth="2" />
        </svg>
      );
    case 'consumer-engagement':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="13" cy="18" r="7" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="23" cy="18" r="7" stroke="#FF5400" strokeWidth="1.8" />
        </svg>
      );
    case 'product-experiences':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <polygon points="18,5 30,12 18,19 6,12" stroke="#FF5400" strokeWidth="1.8" />
          <path d="M6 21L18 28L30 21" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'roadshows-promotions':
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M5 24C10 10 26 26 31 12"
            stroke="#FF5400"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="8" cy="24" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="29" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg className="sdetail-category-emblem" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="4" fill="#FF5400" />
          <circle cx="9" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="27" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="29" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}
