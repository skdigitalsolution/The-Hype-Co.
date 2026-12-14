import { SERVICE_APPROACH_CONTENT } from '../data/servicesPageContent';

/**
 * Five-stage factual execution progression (concept & brief alignment -> on-ground delivery).
 * Pairs a sticky left heading on desktop with numbered typographic bands.
 */
export function ServiceApproachSection() {
  return (
    <section className="services-approach" aria-labelledby="services-approach-title">
      <div className="services-container services-approach-layout">
        <div className="services-approach-sticky">
          <p className="services-eyebrow">{SERVICE_APPROACH_CONTENT.eyebrow}</p>
          <h2
            id="services-approach-title"
            className="services-display-heading"
            data-services-reveal
          >
            {SERVICE_APPROACH_CONTENT.headingLines[0]}
            <br />
            {SERVICE_APPROACH_CONTENT.headingLines[1]}
          </h2>
          <p className="services-approach-lead">{SERVICE_APPROACH_CONTENT.lead}</p>
        </div>

        <ol className="services-approach-list">
          {SERVICE_APPROACH_CONTENT.stages.map((stage) => (
            <li key={stage.step} className="services-approach-row" data-services-approach-row>
              <span className="services-approach-step">{stage.step}</span>
              <div className="services-approach-content">
                <h3>{stage.title}</h3>
                <p>{stage.copy}</p>
              </div>
              <span className="services-approach-rule" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
