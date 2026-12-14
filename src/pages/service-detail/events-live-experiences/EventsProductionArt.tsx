/**
 * Original Stage & Lighting Production Rig Diagram for SRV-01 (Events & Live Experiences).
 * Uses established brand palette (#F9E2E1, #FF5400, #000000) without implying owned rigging inventory.
 */
export function EventsProductionArt() {
  return (
    <svg viewBox="0 0 460 320" fill="none" aria-hidden="true" focusable="false">
      <rect
        x="12"
        y="14"
        width="436"
        height="292"
        rx="24"
        fill="var(--color-brand-cream-secondary)"
        stroke="#000000"
        strokeWidth="2.4"
      />
      {/* Overhead Lighting Truss */}
      <rect x="62" y="52" width="336" height="24" rx="12" fill="#000000" />
      {/* Light Fixture Heads */}
      <circle cx="122" cy="76" r="10" fill="#FF5400" stroke="#000000" strokeWidth="2.2" />
      <circle cx="230" cy="76" r="12" fill="#FF5400" stroke="#000000" strokeWidth="2.2" />
      <circle cx="338" cy="76" r="10" fill="#FF5400" stroke="#000000" strokeWidth="2.2" />

      {/* Animated Beam Sightline Paths via GSAP DrawSVG */}
      <path
        className="sdetail-cap-ray"
        d="M122 86 L68 232"
        stroke="#FF5400"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        className="sdetail-cap-ray"
        d="M230 88 L230 220"
        stroke="#FF5400"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        className="sdetail-cap-ray"
        d="M338 86 L392 232"
        stroke="#FF5400"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Main Stage Backdrop & Platform */}
      <rect
        x="98"
        y="148"
        width="264"
        height="86"
        rx="14"
        fill="#FDF8F5"
        stroke="#000000"
        strokeWidth="2.4"
      />
      <rect
        x="128"
        y="170"
        width="204"
        height="42"
        rx="8"
        fill="#F9E2E1"
        stroke="#FF5400"
        strokeWidth="2"
      />
      <rect
        x="64"
        y="234"
        width="332"
        height="22"
        rx="10"
        fill="#FF5400"
        stroke="#000000"
        strokeWidth="2.4"
      />
      {/* Audience Sightline Arcs */}
      <path
        d="M96 278 Q 230 260, 364 278"
        stroke="#000000"
        strokeWidth="2.4"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
    </svg>
  );
}
