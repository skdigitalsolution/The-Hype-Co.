import type { ServiceDetailProcessConfig } from '../types/serviceDetail.types';
import { ServicePhoto } from './ServicePhoto';

interface ServiceProcessSectionProps {
  process: ServiceDetailProcessConfig;
}

/**
 * Horizontal milestone grid (distinct from Services Overview sticky vertical list)
 * featuring an animated DrawSVG baseline arc across 5 event-delivery stages.
 */
export function ServiceProcessSection({ process }: ServiceProcessSectionProps) {
  return (
    <section className="sdetail-process" aria-labelledby="service-detail-process-title">
      <div className="sdetail-container">
        <div className="sdetail-process-header">
          <p className="sdetail-eyebrow">{process.eyebrow}</p>
          <h2
            id="service-detail-process-title"
            className="sdetail-section-display"
            data-sdetail-reveal
          >
            {process.headingLines[0]}
            <br />
            {process.headingLines[1]}
          </h2>
          <p className="sdetail-section-lead">{process.lead}</p>
        </div>

        <div className="sdetail-process-stage">
          <svg
            className="sdetail-process-svg"
            viewBox="0 0 1200 110"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            {process.variant === 'architectural' ? (
              <>
                <path
                  d="M40 76 L260 76 L280 34 L580 34 L600 76 L880 76 L900 34 L1160 34"
                  stroke="#F9C8B3"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  className="sdetail-process-path"
                  d="M40 76 L260 76 L280 34 L580 34 L600 76 L880 76 L900 34 L1160 34"
                  stroke="#FF5400"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : process.variant === 'ribbon' ? (
              <>
                <path
                  d="M40 62 C180 18, 280 92, 430 48 C580 8, 690 92, 850 50 C980 18, 1080 76, 1160 44"
                  stroke="#F9C8B3"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  className="sdetail-process-path"
                  d="M40 62 C180 18, 280 92, 430 48 C580 8, 690 92, 850 50 C980 18, 1080 76, 1160 44"
                  stroke="#FF5400"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                <path
                  d="M40 55 Q 320 12, 600 55 T 1160 55"
                  stroke="#F9C8B3"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  className="sdetail-process-path"
                  d="M40 55 Q 320 12, 600 55 T 1160 55"
                  stroke="#FF5400"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>

          <ol className="sdetail-process-grid">
            {process.stages.map((stage) => (
              <li key={stage.step} className="sdetail-process-card" data-sdetail-process-card>
                {stage.photoId ? <ServicePhoto id={stage.photoId} /> : null}
                <span className="sdetail-process-step">{stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
