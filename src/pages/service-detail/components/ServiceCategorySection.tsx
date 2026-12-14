import { useState, type ReactNode } from 'react';
import type { ServiceDetailCategoriesConfig } from '../types/serviceDetail.types';

interface ServiceCategorySectionProps {
  categories: ServiceDetailCategoriesConfig;
  renderCategoryEmblem?: (categoryId: string) => ReactNode;
}

/**
 * Accessible interactive format showcase (`01`..`06`).
 * Summaries render visibly by default so meaningful information never depends on hover;
 * activating any item toggles its deeper coordination focus and format examples.
 */
export function ServiceCategorySection({
  categories,
  renderCategoryEmblem,
}: ServiceCategorySectionProps) {
  const [expandedId, setExpandedId] = useState<string>(categories.items[0]?.id ?? '');

  return (
    <section className="sdetail-categories" aria-labelledby="service-detail-categories-title">
      <div className="sdetail-container">
        <div className="sdetail-section-header">
          <p className="sdetail-eyebrow">{categories.eyebrow}</p>
          <h2
            id="service-detail-categories-title"
            className="sdetail-section-display"
            data-sdetail-reveal
          >
            {categories.headingLines[0]}
            <br />
            {categories.headingLines[1]}
          </h2>
          <p className="sdetail-section-lead">{categories.lead}</p>
        </div>

        <ol className="sdetail-category-list">
          {categories.items.map((item) => {
            const isOpen = expandedId === item.id;
            const panelId = `category-panel-${item.id}`;
            return (
              <li
                key={item.id}
                className={`sdetail-category-row${isOpen ? ' is-open' : ''}`}
                data-sdetail-category-row
              >
                <div className="sdetail-category-head">
                  <button
                    type="button"
                    className="sdetail-category-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpandedId((prev) => (prev === item.id ? '' : item.id))}
                  >
                    <span className="sdetail-category-num-group">
                      <span className="sdetail-category-num">{item.number}</span>
                      {renderCategoryEmblem ? (
                        <span className="sdetail-category-emblem" aria-hidden="true">
                          {renderCategoryEmblem(item.id)}
                        </span>
                      ) : null}
                    </span>
                    <span className="sdetail-category-title-wrap">
                      <span className="sdetail-category-title">{item.title}</span>
                      <span className="sdetail-category-summary">{item.summary}</span>
                    </span>
                    <span className="sdetail-category-toggle-pill" aria-hidden="true">
                      {isOpen ? 'Hide scope −' : 'View scope +'}
                    </span>
                  </button>
                </div>

                <div id={panelId} className="sdetail-category-panel" hidden={!isOpen}>
                  <p className="sdetail-category-focus">{item.coordinationFocus}</p>
                  <ul className="sdetail-category-examples">
                    {item.examples.map((example) => (
                      <li key={example}>{example}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
