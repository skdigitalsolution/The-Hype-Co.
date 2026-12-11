import type { ServiceIllustrationKind } from '../servicesContent';

interface ServiceIllustrationProps {
  kind: ServiceIllustrationKind;
}

/**
 * Eight original lightweight geometric emblems using the Three-Color Hype Co. system
 * (#F9E2E1 blush disc, #FF5400 orange accents, #000000 crisp 2.4px stroke weight).
 */
export function ServiceIllustration({ kind }: ServiceIllustrationProps) {
  return (
    <svg
      className="home-services-emblem"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="var(--color-brand-blush)"
        stroke="#FF5400"
        strokeWidth="2.4"
      />
      {renderEmblemPaths(kind)}
    </svg>
  );
}

function renderEmblemPaths(kind: ServiceIllustrationKind) {
  switch (kind) {
    case 'events':
      return (
        <>
          <path
            d="M32 14L36.2 26.8L49 27L38.8 34.8L42.6 47.4L32 39.8L21.4 47.4L25.2 34.8L15 27L27.8 26.8L32 14Z"
            fill="#FF5400"
            stroke="#000000"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="4" fill="#FDF8F5" />
        </>
      );
    case 'exhibitions':
      return (
        <>
          <path
            d="M16 44V26C16 19.4 23.2 15 32 15C40.8 15 48 19.4 48 26V44"
            stroke="#000000"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M23 44V30C23 25.8 27 23 32 23C37 23 41 25.8 41 30V44"
            fill="#FF5400"
            stroke="#000000"
            strokeWidth="2.2"
          />
          <line
            x1="13"
            y1="44"
            x2="51"
            y2="44"
            stroke="#000000"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </>
      );
    case 'activations':
      return (
        <>
          <path
            d="M32 13L35.6 25.2L48 21.6L39.6 31.4L49.4 39.6L36.8 39.2L37.4 51L30 41.2L19.6 47L24.2 35.4L13.6 30.8L25.6 27.2L22 15.8L32 22.8V13Z"
            fill="#FF5400"
            stroke="#000000"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="3.5" fill="#000000" />
        </>
      );
    case 'mice':
      return (
        <>
          <circle cx="32" cy="32" r="14" stroke="#000000" strokeWidth="2.4" fill="#FDF8F5" />
          <ellipse cx="32" cy="32" rx="6.5" ry="14" stroke="#000000" strokeWidth="2" />
          <line x1="18" y1="32" x2="46" y2="32" stroke="#000000" strokeWidth="2" />
          <path
            d="M14 40C20 45 44 19 50 24"
            stroke="#FF5400"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </>
      );
    case 'weddings':
      return (
        <>
          <path
            d="M17 45V30C17 22.5 24 18 32 18C40 18 47 22.5 47 30V45"
            stroke="#000000"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M25 29C25 25.5 28.5 23 32 27C35.5 23 39 25.5 39 29C39 34 32 39 32 39C32 39 25 34 25 29Z"
            fill="#FF5400"
            stroke="#000000"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <line
            x1="14"
            y1="45"
            x2="50"
            y2="45"
            stroke="#000000"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      );
    case 'sports':
      return (
        <>
          <path
            d="M22 18H42V29C42 34.5 37.5 39 32 39C26.5 39 22 34.5 22 29V18Z"
            fill="#FF5400"
            stroke="#000000"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M22 21H16V26C16 29 18.5 31 22 31"
            stroke="#000000"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M42 21H48V26C48 29 45.5 31 42 31"
            stroke="#000000"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line x1="32" y1="39" x2="32" y2="46" stroke="#000000" strokeWidth="2.4" />
          <line
            x1="23"
            y1="46"
            x2="41"
            y2="46"
            stroke="#000000"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </>
      );
    case 'digital':
      return (
        <>
          <rect
            x="17"
            y="19"
            width="30"
            height="22"
            rx="5"
            fill="#FDF8F5"
            stroke="#000000"
            strokeWidth="2.4"
          />
          <circle cx="26" cy="30" r="3" fill="#FF5400" />
          <circle cx="38" cy="30" r="3" fill="#000000" />
          <path d="M26 30H38" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M25 46H39" stroke="#FF5400" strokeWidth="2.6" strokeLinecap="round" />
        </>
      );
    case 'pr':
      return (
        <>
          <rect
            x="26"
            y="15"
            width="12"
            height="20"
            rx="6"
            fill="#FF5400"
            stroke="#000000"
            strokeWidth="2.2"
          />
          <path
            d="M20 30C20 36.6 25.4 41 32 41C38.6 41 44 36.6 44 30"
            stroke="#000000"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="32"
            y1="41"
            x2="32"
            y2="48"
            stroke="#000000"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="25"
            y1="48"
            x2="39"
            y2="48"
            stroke="#000000"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      );
  }
}
