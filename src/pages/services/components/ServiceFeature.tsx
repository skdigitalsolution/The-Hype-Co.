import type { MouseEvent } from 'react';
import { Link } from 'react-router';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { isServiceDetailImplemented } from '@/config/routes';
import { ServiceIllustration } from '@/pages/home/ServicesSection/ServiceIllustration';
import type { ServiceId } from '@/types/service';
import type { ServiceFeatureSpec } from '../data/servicesPageContent';
import { ServiceMedia } from './ServiceMedia';
import { ServiceScopeList } from './ServiceScopeList';

interface ServiceFeatureProps {
  service: ServiceFeatureSpec;
  activeVideoId: ServiceId | null;
  onClaimVideo: (serviceId: ServiceId) => void;
  onReleaseVideo: (serviceId: ServiceId) => void;
  onEnquire: (event: MouseEvent<HTMLButtonElement>, serviceId: ServiceId) => void;
}

/**
 * Editorial presentation block for a canonical service category (`SRV-01`..`SRV-08`).
 * Alternates composition by `layoutVariant` without hiding meaningful content behind cards.
 */
export function ServiceFeature({
  service,
  activeVideoId,
  onClaimVideo,
  onReleaseVideo,
  onEnquire,
}: ServiceFeatureProps) {
  return (
    <article
      id={`service-${service.id.toLowerCase()}`}
      className={`services-feature services-feature-${service.layoutVariant}`}
      data-service-feature
      data-service-id={service.id}
      data-service-route={service.category.route}
      aria-labelledby={`heading-${service.id.toLowerCase()}`}
    >
      <div className="services-feature-copy">
        <div className="services-feature-meta">
          <div className="services-feature-emblem" aria-hidden="true">
            <ServiceIllustration kind={service.illustration} />
          </div>
          <div>
            <span className="services-feature-index">
              {service.orderLabel} / {service.headlineTag}
            </span>
          </div>
        </div>

        <h2
          id={`heading-${service.id.toLowerCase()}`}
          className="services-feature-title"
          data-services-reveal
        >
          {service.category.title}
        </h2>

        <p className="services-feature-summary">{service.summary}</p>

        <div className="services-feature-scope">
          <p className="services-scope-label">Service Focus</p>
          <ServiceScopeList items={service.highlights} serviceTitle={service.category.title} />
        </div>

        <div className="services-feature-actions">
          {isServiceDetailImplemented(service.slug) ? (
            <Link
              to={service.category.route}
              className="services-explore-link"
              aria-label={`Explore Service — ${service.category.title}`}
            >
              <span>Explore Service</span>
              <span className="services-explore-arrow" aria-hidden="true">
                <ArrowIcon direction="up-right" size="sm" />
              </span>
            </Link>
          ) : null}
          <button
            type="button"
            className="services-enquire-btn"
            aria-label={`Enquire about ${service.shortTitle} — ${service.category.title}`}
            aria-haspopup="dialog"
            aria-controls="global-contact"
            onClick={(event) => onEnquire(event, service.id)}
          >
            <span>Enquire about {service.shortTitle}</span>
            <span className="services-enquire-arrow" aria-hidden="true">
              <ArrowIcon direction="up-right" size="sm" />
            </span>
          </button>
          {!isServiceDetailImplemented(service.slug) ? (
            <span className="services-upcoming-note">
              Dedicated guide planned ({service.category.route})
            </span>
          ) : null}
        </div>
      </div>

      <div className="services-feature-media" data-services-media>
        <ServiceMedia
          serviceId={service.id}
          media={service.media}
          activeVideoId={activeVideoId}
          onClaimVideo={onClaimVideo}
          onReleaseVideo={onReleaseVideo}
        />
      </div>
    </article>
  );
}
