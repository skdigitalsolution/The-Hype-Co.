import type { ReactNode } from 'react';
import type { ServiceDetailCapabilitiesConfig } from '../types/serviceDetail.types';

interface ServiceCapabilitiesSectionProps {
  capabilities: ServiceDetailCapabilitiesConfig;
  illustrationSlot?: ReactNode;
}

/**
 * Editorial capabilities breakdown pairing custom domain illustration slot
 * on left with factual production/coordination pillars on right.
 */
export function ServiceCapabilitiesSection({
  capabilities,
  illustrationSlot,
}: ServiceCapabilitiesSectionProps) {
  return (
    <section className="sdetail-capabilities" aria-labelledby="service-detail-capabilities-title">
      <div className="sdetail-container sdetail-capabilities-layout">
        <div className="sdetail-capabilities-aside">
          <p className="sdetail-eyebrow">{capabilities.eyebrow}</p>
          <h2
            id="service-detail-capabilities-title"
            className="sdetail-section-display"
            data-sdetail-reveal
          >
            {capabilities.headingLines[0]}
            <br />
            {capabilities.headingLines[1]}
          </h2>
          <p className="sdetail-section-lead">{capabilities.lead}</p>
          {illustrationSlot ? (
            <div className="sdetail-capabilities-art">{illustrationSlot}</div>
          ) : null}
        </div>

        <ol className="sdetail-capabilities-grid">
          {capabilities.items.map((item) => (
            <li key={item.number} className="sdetail-capability-card" data-sdetail-capability-card>
              <span className="sdetail-capability-num">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
