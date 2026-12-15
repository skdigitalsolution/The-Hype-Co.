import { useCallback, useRef, useState } from 'react';
import { useGSAP } from '@/animations/core/gsap';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ServiceDetailLayout } from '../components/ServiceDetailLayout';
import { MiceCapabilityArt, MiceFormatThumb } from './MiceCapabilityArt';
import { MiceHeroArt } from './MiceHeroArt';
import { MiceJourney } from './MiceJourney';
import { MICE_CONTENT } from './miceContent';
import { setupMiceMotion } from './miceMotion';
import './mice.css';

/**
 * Lazy-loaded route module for `/services/mice-corporate-travel` (`SRV-04`).
 * Reuses the established `ServiceDetailLayout` system with original photorealistic 3D studio
 * renders (`3D-MICE-HERO`, `3D-MICE-CAPS`), curated corporate photography, M-I-C-E format
 * thumbnails, and the interactive 5-stage conceptual corporate experience journey.
 */
export function Component() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const { hasCompletedPreloader } = useInteraction();
  const reducedMotion = useReducedMotion();

  // Start statically complete (Stage 05) at load & reduced-motion; syncs smoothly once scrolled deliberately.
  const [activeStage, setActiveStage] = useState<number>(5);
  const manualLockProgressRef = useRef<number | null>(null);
  const lastScrollProgressRef = useRef<number>(0);
  const lastEmittedStageRef = useRef<number>(5);

  const handleManualStageSelect = useCallback((stageId: number) => {
    manualLockProgressRef.current = lastScrollProgressRef.current;
    lastEmittedStageRef.current = stageId;
    setActiveStage(stageId);
  }, []);

  const handleScrollStageChange = useCallback((stageId: number, progress: number) => {
    lastScrollProgressRef.current = progress;
    if (manualLockProgressRef.current !== null) {
      if (Math.abs(progress - manualLockProgressRef.current) < 0.16) {
        return;
      }
      manualLockProgressRef.current = null;
    }
    if (lastEmittedStageRef.current !== stageId) {
      lastEmittedStageRef.current = stageId;
      setActiveStage(stageId);
    }
  }, []);

  useGSAP(
    () => {
      if (!scopeRef.current) return;
      return setupMiceMotion({
        root: scopeRef.current,
        reducedMotion,
        ready: hasCompletedPreloader,
        onScrollStageChange: handleScrollStageChange,
      });
    },
    {
      scope: scopeRef,
      dependencies: [handleScrollStageChange, hasCompletedPreloader, reducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={scopeRef}>
      <ServiceDetailLayout
        config={MICE_CONTENT}
        heroIllustration={<MiceHeroArt />}
        renderCategoryEmblem={(categoryId) => <MiceFormatThumb categoryId={categoryId} />}
        showcaseSlot={
          <MiceJourney activeStage={activeStage} onSelectStage={handleManualStageSelect} />
        }
        capabilitiesIllustration={<MiceCapabilityArt />}
      />
    </div>
  );
}
