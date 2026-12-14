import { INTEGRATED_CAPABILITIES_CONTENT } from '../data/servicesPageContent';

/**
 * Editorial explanation of how confirmed Hype Co. services combine around one brief,
 * accompanied by a subtle original vector connection track drawn on scroll.
 */
export function IntegratedCapabilitiesSection() {
  return (
    <section className="services-capabilities" aria-labelledby="services-capabilities-title">
      <div className="services-container">
        <div className="services-capabilities-header">
          <p className="services-eyebrow">{INTEGRATED_CAPABILITIES_CONTENT.eyebrow}</p>
          <h2
            id="services-capabilities-title"
            className="services-display-heading"
            data-services-reveal
          >
            {INTEGRATED_CAPABILITIES_CONTENT.headingLines[0]}
            <br />
            {INTEGRATED_CAPABILITIES_CONTENT.headingLines[1]}
          </h2>
          <p className="services-capabilities-lead">{INTEGRATED_CAPABILITIES_CONTENT.lead}</p>
        </div>

        <div className="services-capabilities-stage">
          <svg
            className="services-capabilities-track"
            viewBox="0 0 1200 180"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="services-capabilities-track-bg"
              d="M40 90 C 210 20, 390 160, 600 90 C 810 20, 990 160, 1160 90"
              stroke="#F9C8B3"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              className="services-capabilities-path"
              d="M40 90 C 210 20, 390 160, 600 90 C 810 20, 990 160, 1160 90"
              stroke="#FF5400"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>

          <ol className="services-capabilities-grid">
            {INTEGRATED_CAPABILITIES_CONTENT.clusters.map((cluster) => (
              <li key={cluster.index} className="services-cluster-card" data-services-cluster>
                <span className="services-cluster-num">{cluster.index}</span>
                <h3>{cluster.title}</h3>
                <ul className="services-cluster-pairs">
                  {cluster.pairings.map((pair) => (
                    <li key={pair}>{pair}</li>
                  ))}
                </ul>
                <p>{cluster.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
