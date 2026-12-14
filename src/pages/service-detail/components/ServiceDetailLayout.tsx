import { useCallback, useRef, useState, type ReactNode } from 'react';
import { useGSAP } from '@/animations/core/gsap';
import { Footer } from '@/components/layout/Footer/Footer';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { setupServiceDetailMotion } from '../animations/serviceDetailMotion';
import type { ServiceDetailPageConfig } from '../types/serviceDetail.types';
import { RelatedServices } from './RelatedServices';
import { ServiceAtmosphereGallery } from './ServiceAtmosphereGallery';
import { ServiceCapabilitiesSection } from './ServiceCapabilitiesSection';
import { ServiceCategorySection } from './ServiceCategorySection';
import { ServiceDetailContact } from './ServiceDetailContact';
import { ServiceDetailHero } from './ServiceDetailHero';
import { ServiceDetailIntroduction } from './ServiceDetailIntroduction';
import { ServiceProcessSection } from './ServiceProcessSection';
import '../serviceDetail.css';

interface ServiceDetailLayoutProps {
  config: ServiceDetailPageConfig;
  heroIllustration?: ReactNode;
  showcaseSlot?: ReactNode;
  renderCategoryEmblem?: (categoryId: string) => ReactNode;
  capabilitiesIllustration?: ReactNode;
}

/**
 * Reusable page-level orchestrator for individual service detail destinations (`/services/:slug`).
 * Manages scoped GSAP animations, single-active-video playback coordination across Hero & Gallery,
 * shared global Footer placement, and accessible semantic structure.
 */
export function ServiceDetailLayout({
  config,
  heroIllustration,
  showcaseSlot,
  renderCategoryEmblem,
  capabilitiesIllustration,
}: ServiceDetailLayoutProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { hasCompletedPreloader } = useInteraction();
  const reducedMotion = useReducedMotion();
  const [activeVideoSlot, setActiveVideoSlot] = useState<string | null>(null);

  const handleClaimVideo = useCallback((slotId: string) => {
    setActiveVideoSlot(slotId);
  }, []);

  const handleReleaseVideo = useCallback((slotId: string) => {
    setActiveVideoSlot((prev) => (prev === slotId ? null : prev));
  }, []);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      return setupServiceDetailMotion({
        root: rootRef.current,
        namespace: config.motionNamespace,
        reducedMotion,
        ready: hasCompletedPreloader,
      });
    },
    {
      scope: rootRef,
      dependencies: [config.motionNamespace, hasCompletedPreloader, reducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={rootRef} className={`sdetail-page sdetail-theme-${config.slug}`}>
      <ServiceDetailHero
        hero={config.hero}
        heroIllustration={heroIllustration}
        activeVideoSlot={activeVideoSlot}
        onClaimVideo={handleClaimVideo}
        onReleaseVideo={handleReleaseVideo}
      />
      <ServiceDetailIntroduction intro={config.intro} />
      <ServiceCategorySection
        categories={config.categories}
        renderCategoryEmblem={renderCategoryEmblem}
      />
      {showcaseSlot ? (
        showcaseSlot
      ) : config.gallery ? (
        <ServiceAtmosphereGallery
          gallery={config.gallery}
          activeVideoSlot={activeVideoSlot}
          onClaimVideo={handleClaimVideo}
          onReleaseVideo={handleReleaseVideo}
        />
      ) : null}
      <ServiceCapabilitiesSection
        capabilities={config.capabilities}
        illustrationSlot={capabilitiesIllustration}
      />
      <ServiceProcessSection process={config.process} />
      <ServiceDetailContact contact={config.contact} />
      <RelatedServices related={config.related} />
      <Footer />
    </div>
  );
}
