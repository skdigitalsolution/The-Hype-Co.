import { useRef } from 'react';
import { useGSAP } from '@/animations/core/gsap';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ServiceDetailLayout } from '../components/ServiceDetailLayout';
import { ExhibitionArchitecturalShowcase } from './ExhibitionAssemblyArt';
import { ExhibitionCategoryEmblem, ExhibitionDisplayArt } from './ExhibitionDisplayArt';
import { ExhibitionHeroArt } from './ExhibitionHeroArt';
import { EXHIBITIONS_CONTENT } from './exhibitionsContent';
import { setupExhibitionsMotion } from './exhibitionsMotion';
import './exhibitions.css';

/**
 * Lazy-loaded route module for `/services/exhibitions-trade-shows-conferences` (`SRV-02`).
 * Reuses the Phase 19 detail-page architecture while introducing exhibition-specific architectural diagrams,
 * an interactive/scroll-linked 6-stage pavilion assembly showcase, and architectural process stepped lines.
 */
export function Component() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const { hasCompletedPreloader } = useInteraction();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!scopeRef.current) return;
      return setupExhibitionsMotion({
        root: scopeRef.current,
        reducedMotion,
        ready: hasCompletedPreloader,
      });
    },
    {
      scope: scopeRef,
      dependencies: [hasCompletedPreloader, reducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={scopeRef}>
      <ServiceDetailLayout
        config={EXHIBITIONS_CONTENT}
        heroIllustration={<ExhibitionHeroArt />}
        renderCategoryEmblem={(categoryId) => <ExhibitionCategoryEmblem categoryId={categoryId} />}
        showcaseSlot={<ExhibitionArchitecturalShowcase />}
        capabilitiesIllustration={<ExhibitionDisplayArt />}
      />
    </div>
  );
}
