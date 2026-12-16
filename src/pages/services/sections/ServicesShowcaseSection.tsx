import { useCallback, useState, type MouseEvent } from 'react';
import { useInteraction } from '@/hooks/useInteraction';
import type { ServiceId } from '@/types/service';
import { ServiceFeature } from '../components/ServiceFeature';
import { SERVICES_FEATURE_LIST } from '../data/servicesPageContent';

/**
 * Primary 8-category showcase section presenting all confirmed Hype Co. services
 * (`SRV-01`..`SRV-08`) with coordinated single-active-video playback and service-aware Contact CTA.
 */
export function ServicesShowcaseSection() {
  const { triggerContactAction } = useInteraction();
  const [activeVideoId, setActiveVideoId] = useState<ServiceId | null>(null);

  const handleClaimVideo = useCallback((serviceId: ServiceId) => {
    setActiveVideoId(serviceId);
  }, []);

  const handleReleaseVideo = useCallback((serviceId: ServiceId) => {
    setActiveVideoId((current) => (current === serviceId ? null : current));
  }, []);

  const handleEnquire = useCallback(
    (event: MouseEvent<HTMLButtonElement>, serviceId: ServiceId) => {
      triggerContactAction(event, {
        mode: 'quote',
        serviceId,
        sourceSection: `services-overview-${serviceId.toLowerCase()}`,
      });
    },
    [triggerContactAction],
  );

  return (
    <section
      className="services-showcase"
      aria-label="Complete directory of eight service categories"
    >
      <div className="services-container">
        <div className="services-features-stack">
          {SERVICES_FEATURE_LIST.map((service) => (
            <ServiceFeature
              key={service.id}
              service={service}
              activeVideoId={activeVideoId}
              onClaimVideo={handleClaimVideo}
              onReleaseVideo={handleReleaseVideo}
              onEnquire={handleEnquire}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
