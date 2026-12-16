import { Link } from 'react-router';
import { APP_ROUTES, getServiceRoute, isServiceDetailComplete } from '@/config/routes';
import { useInteraction } from '@/hooks/useInteraction';
import type { ServiceDetailRelatedConfig } from '../types/serviceDetail.types';
import { ServicePhoto } from './ServicePhoto';

interface RelatedServicesProps {
  related: ServiceDetailRelatedConfig;
}

/**
 * Complementary service links synchronized with `IMPLEMENTED_SERVICE_SLUGS`.
 * Links finished service routes directly; unbuilt future routes link cleanly to
 * their Services Overview section or preselected enquiry modal without dead-end promises.
 */
export function RelatedServices({ related }: RelatedServicesProps) {
  const { triggerContactAction } = useInteraction();

  return (
    <section className="sdetail-related" aria-labelledby="service-detail-related-title">
      <div className="sdetail-container">
        <div className="sdetail-related-header">
          <div>
            <p className="sdetail-eyebrow">{related.eyebrow}</p>
            <h2 id="service-detail-related-title" className="sdetail-related-heading">
              {related.heading}
            </h2>
          </div>
          <Link to={APP_ROUTES.SERVICES} className="sdetail-related-back">
            <span aria-hidden="true">←</span>
            <span>{related.backLabel}</span>
          </Link>
        </div>

        <ul className="sdetail-related-grid">
          {related.items.map((item) => {
            const detailReady = isServiceDetailComplete(item.slug);
            return (
              <li key={item.id} className="sdetail-related-card">
                {item.photoId ? (
                  <div className="sdetail-related-thumbnail">
                    <ServicePhoto id={item.photoId} />
                  </div>
                ) : null}
                <span className="sdetail-related-id">{item.id}</span>
                <h3>{item.title}</h3>
                <p>{item.reason}</p>
                <div className="sdetail-related-actions">
                  {detailReady ? (
                    <Link to={getServiceRoute(item.slug)} className="sdetail-related-link">
                      Explore service <span aria-hidden="true">↗</span>
                    </Link>
                  ) : (
                    <>
                      <Link
                        to={`${APP_ROUTES.SERVICES}#service-${item.id.toLowerCase()}`}
                        className="sdetail-related-link"
                      >
                        View in Overview <span aria-hidden="true">→</span>
                      </Link>
                      <button
                        type="button"
                        className="sdetail-related-enquire"
                        aria-haspopup="dialog"
                        aria-controls="global-contact"
                        onClick={(event) =>
                          triggerContactAction(event, {
                            mode: 'quote',
                            serviceId: item.id,
                            sourceSection: `related-${item.id.toLowerCase()}`,
                          })
                        }
                      >
                        Enquire
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
