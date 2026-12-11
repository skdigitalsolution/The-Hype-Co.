import type { CSSProperties } from 'react';
import type { HomepageServicePresentation } from '../servicesContent';
import { ServiceIllustration } from './ServiceIllustration';
import type { ServicePathAnchor } from './servicesGeometry';

interface ServiceNodeProps {
  service: HomepageServicePresentation;
  anchor: ServicePathAnchor;
  index: number;
}

export function ServiceNode({ service, anchor, index }: ServiceNodeProps) {
  const nodeStyle = {
    '--node-x': `${anchor.xPct.toFixed(4)}%`,
    '--node-y': `${anchor.yPct.toFixed(4)}%`,
    '--capsule-tilt': `${service.capsuleTiltDeg}deg`,
  } as CSSProperties;

  const isOdd = index % 2 === 0;

  return (
    <li
      className={`home-services-node ${isOdd ? 'home-services-node--odd' : 'home-services-node--even'}`}
      data-service-id={service.category.id}
      data-service-slug={service.slug}
      style={nodeStyle}
    >
      <div className="home-services-node-card">
        <h3 className="home-services-node-heading">
          <span className="sr-only">
            {service.category.title}: {service.ariaScope}
          </span>
          <span className="home-services-lockup" aria-hidden="true">
            <span className="home-services-line-top">
              <span className="home-services-word-before">{service.wordBefore}</span>
              <span className="home-services-badge" data-service-badge="">
                <ServiceIllustration kind={service.illustration} />
              </span>
            </span>
            <span className="home-services-word-after">{service.wordAfter}</span>
          </span>
        </h3>

        <div className="home-services-capsule-tilt">
          <p className="home-services-capsule" data-service-capsule="">
            {service.scopeCapsule}
          </p>
        </div>
      </div>
    </li>
  );
}
