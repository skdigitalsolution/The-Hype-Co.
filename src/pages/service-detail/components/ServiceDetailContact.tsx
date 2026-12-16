import { MagneticCTA } from '@/components/ui/MagneticCTA';
import { SERVICE_CATEGORIES } from '@/data/services';
import { useInteraction } from '@/hooks/useInteraction';
import type { ServiceDetailContactConfig } from '../types/serviceDetail.types';

interface ServiceDetailContactProps {
  contact: ServiceDetailContactConfig;
}

/**
 * Closing enquiry invitation preselecting the active canonical Service ID (`SRV-01`, etc.)
 * inside the single global ContactModal while preserving unsent user drafts cleanly.
 */
export function ServiceDetailContact({ contact }: ServiceDetailContactProps) {
  const { triggerContactAction } = useInteraction();

  return (
    <section className="sdetail-contact" aria-labelledby="service-detail-contact-title">
      <div className="sdetail-container sdetail-contact-inner">
        <p className="sdetail-eyebrow">{contact.eyebrow}</p>
        <h2
          id="service-detail-contact-title"
          className="sdetail-section-display"
          data-sdetail-reveal
        >
          {contact.headingLines[0]}
          <br />
          {contact.headingLines[1]}
        </h2>
        <p className="sdetail-contact-copy">{contact.copy}</p>
        <div className="sdetail-contact-cta">
          <MagneticCTA
            size="lg"
            label={contact.ctaLabel}
            ariaLabel={`${contact.ctaLabel} — ${SERVICE_CATEGORIES.find((service) => service.id === contact.serviceId)?.title ?? ''}`}
            onClick={(event) =>
              triggerContactAction(event, {
                mode: 'contact',
                serviceId: contact.serviceId,
                sourceSection: `detail-contact-${contact.serviceId.toLowerCase()}`,
              })
            }
            dialogId="global-contact"
          />
          <button
            type="button"
            className="sdetail-quote-pill"
            aria-haspopup="dialog"
            aria-controls="global-contact"
            aria-label={`Get a Quote — ${SERVICE_CATEGORIES.find((service) => service.id === contact.serviceId)?.title ?? ''}`}
            onClick={(event) =>
              triggerContactAction(event, {
                mode: 'quote',
                serviceId: contact.serviceId,
                sourceSection: `detail-quote-${contact.serviceId.toLowerCase()}`,
              })
            }
          >
            Get a Quote <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
