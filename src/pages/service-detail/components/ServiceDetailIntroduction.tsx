import type { ServiceDetailIntroConfig } from '../types/serviceDetail.types';

interface ServiceDetailIntroductionProps {
  intro: ServiceDetailIntroConfig;
}

/**
 * Two-column editorial narrative band adapted from Two26 detail-page proportions
 * (`0.35fr` sticky context sidebar + `0.65fr` statement, paragraphs, and scope pills).
 */
export function ServiceDetailIntroduction({ intro }: ServiceDetailIntroductionProps) {
  return (
    <section className="sdetail-intro" aria-labelledby="service-detail-intro-title">
      <div className="sdetail-container sdetail-intro-grid">
        <aside className="sdetail-intro-aside">
          <p className="sdetail-eyebrow">{intro.eyebrow}</p>
          <p className="sdetail-aside-label">{intro.asideLabel}</p>
          <p className="sdetail-aside-detail">{intro.asideDetail}</p>
        </aside>

        <div className="sdetail-intro-body">
          <h2
            id="service-detail-intro-title"
            className="sdetail-section-display"
            data-sdetail-reveal
          >
            {intro.headingLines[0]}
            <br />
            {intro.headingLines[1]}
          </h2>

          <div className="sdetail-intro-paragraphs" data-sdetail-word-reveal>
            {intro.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <ul className="sdetail-scope-tags" aria-label="Primary event formats">
            {intro.scopeTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
