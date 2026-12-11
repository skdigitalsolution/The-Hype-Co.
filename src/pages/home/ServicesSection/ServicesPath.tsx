import type { RefObject } from 'react';
import type { ServicesPathSpec } from './servicesGeometry';

interface ServicesPathProps {
  spec: ServicesPathSpec;
  activePathRef: RefObject<SVGPathElement | null>;
}

/**
 * Layered inactive (#F9C8B3) and scroll-drawn active (#FF5400) curved SVG ribbon.
 */
export function ServicesPath({ spec, activePathRef }: ServicesPathProps) {
  return (
    <svg
      className="home-services-svg"
      viewBox={`0 0 ${spec.viewBoxWidth} ${spec.viewBoxHeight}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="home-services-path-track"
        d={spec.pathD}
        fill="none"
        stroke="var(--color-service-path-inactive)"
        strokeWidth={spec.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        ref={activePathRef}
        className="home-services-path-active"
        d={spec.pathD}
        fill="none"
        stroke="var(--color-brand-primary)"
        strokeWidth={spec.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
