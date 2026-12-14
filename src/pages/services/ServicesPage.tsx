import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@/animations/core/gsap';
import { Footer } from '@/components/layout/Footer/Footer';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ServiceId } from '@/types/service';
import { setupServicesPageMotion } from './animations/servicesPageMotion';
import { IntegratedCapabilitiesSection } from './sections/IntegratedCapabilitiesSection';
import { ServiceApproachSection } from './sections/ServiceApproachSection';
import { ServicesContactSection } from './sections/ServicesContactSection';
import { ServicesHeroSection } from './sections/ServicesHeroSection';
import { ServicesIntroSection } from './sections/ServicesIntroSection';
import { ServicesNavigator } from './sections/ServicesNavigator';
import { ServicesShowcaseSection } from './sections/ServicesShowcaseSection';
import './servicesPage.css';

/**
 * Complete Services Overview Page (`/services`) — Phase 18.
 * Combines Two26 Studio editorial patterns into an original eight-category presentation
 * built strictly from verified Hype Co. documentation, original emblems and licensed stock assets.
 */
export function Component() {
  const rootRef = useRef<HTMLDivElement>(null);
  const navigatorRef = useRef<HTMLElement>(null);
  const { hasCompletedPreloader } = useInteraction();
  const reducedMotion = useReducedMotion();
  const [activeServiceId, setActiveServiceId] = useState<ServiceId>('SRV-01');

  useGSAP(
    () => {
      if (!rootRef.current) return;
      return setupServicesPageMotion({
        root: rootRef.current,
        reducedMotion,
        ready: hasCompletedPreloader,
      });
    },
    { scope: rootRef, dependencies: [hasCompletedPreloader, reducedMotion], revertOnUpdate: true },
  );

  // Track active service feature cleanly via IntersectionObserver (zero per-frame scroll state)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const features = Array.from(root.querySelectorAll<HTMLElement>('[data-service-feature]'));
    if (features.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const nextId = visible?.target.getAttribute('data-service-id') as ServiceId | null;
        if (nextId) {
          setActiveServiceId(nextId);
        }
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: [0.1, 0.4] },
    );

    features.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="services-page">
      <ServicesHeroSection />
      <ServicesIntroSection />
      <div className="services-directory-band">
        <ServicesNavigator
          navRef={navigatorRef}
          activeServiceId={activeServiceId}
          onSelectService={setActiveServiceId}
        />
        <ServicesShowcaseSection />
      </div>
      <IntegratedCapabilitiesSection />
      <ServiceApproachSection />
      <ServicesContactSection />
      <Footer />
    </div>
  );
}
