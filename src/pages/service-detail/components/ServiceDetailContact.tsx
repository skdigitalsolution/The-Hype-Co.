import { MagneticCTA } from '@/components/ui/MagneticCTA';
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
            onClick={(event) => triggerContactAction(event, { serviceId: contact.serviceId })}
            dialogId="global-contact"
          />
        </div>
      </div>
    </section>
  );
}
