import { SERVICES_SECTION_HEADER } from '../servicesContent';

export function ServicesHeading() {
  return (
    <header className="home-services-header">
      <div className="home-services-header-grid">
        <p className="home-services-eyebrow">({SERVICES_SECTION_HEADER.eyebrow})</p>
        <h2 id="home-services-heading" className="home-services-title">
          {SERVICES_SECTION_HEADER.headingLines.map((line) => (
            <span key={line} className="home-services-title-line">
              {line}
            </span>
          ))}
        </h2>
      </div>
    </header>
  );
}
