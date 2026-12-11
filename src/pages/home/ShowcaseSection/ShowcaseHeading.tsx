import { SHOWCASE_SECTION_COPY } from '../showcaseContent';

/**
 * Editorial showcase split header mirroring Two26 Studio's FEATURED PROJECTS / SELECTED WORKS
 * band while honestly presenting THE HYPE CO. capabilities and stock event atmosphere.
 */
export function ShowcaseHeading() {
  return (
    <header className="home-showcase-header">
      <div className="home-showcase-header-grid">
        <p className="type-label home-showcase-eyebrow">{SHOWCASE_SECTION_COPY.eyebrow}</p>
        <h2 id="home-showcase-heading" className="home-showcase-title">
          {SHOWCASE_SECTION_COPY.headingLines[0]}
          <br />
          {SHOWCASE_SECTION_COPY.headingLines[1]}
        </h2>
      </div>
    </header>
  );
}
