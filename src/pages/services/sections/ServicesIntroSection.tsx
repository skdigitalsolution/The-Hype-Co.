import { SERVICES_INTRO_CONTENT } from '../data/servicesPageContent';

export function ServicesIntroSection() {
  return (
    <section className="services-intro-band" aria-labelledby="services-intro-heading">
      <div className="services-container">
        <p className="services-eyebrow">{SERVICES_INTRO_CONTENT.eyebrow}</p>
        <h2
          id="services-intro-heading"
          className="services-intro-statement"
          data-services-word-reveal
        >
          {SERVICES_INTRO_CONTENT.statement}
        </h2>
      </div>
    </section>
  );
}
