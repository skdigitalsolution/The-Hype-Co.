import { MagneticCTA } from '@/components/ui/MagneticCTA';
import { useInteraction } from '@/hooks/useInteraction';
import { SERVICES_CONTACT_CONTENT } from '../data/servicesPageContent';

export function ServicesContactSection() {
  const { triggerContactAction } = useInteraction();

  return (
    <section className="services-contact-band" aria-labelledby="services-contact-title">
      <div className="services-container services-contact-inner">
        <p className="services-eyebrow">{SERVICES_CONTACT_CONTENT.eyebrow}</p>
        <h2 id="services-contact-title" className="services-display-heading" data-services-reveal>
          {SERVICES_CONTACT_CONTENT.headingLines[0]}
          <br />
          {SERVICES_CONTACT_CONTENT.headingLines[1]}
        </h2>
        <p className="services-contact-copy">{SERVICES_CONTACT_CONTENT.copy}</p>
        <div className="services-contact-cta">
          <MagneticCTA
            size="lg"
            label={SERVICES_CONTACT_CONTENT.ctaLabel}
            onClick={(event) =>
              triggerContactAction(event, { mode: 'contact', sourceSection: 'services-closing' })
            }
            dialogId="global-contact"
          />
          <button
            type="button"
            className="sdetail-quote-pill"
            aria-haspopup="dialog"
            aria-controls="global-contact"
            onClick={(event) =>
              triggerContactAction(event, { mode: 'quote', sourceSection: 'services-quote' })
            }
          >
            Request Event Quote <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
