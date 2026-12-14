import { useCallback, useRef, useState } from 'react';
import { useGSAP } from '@/animations/core/gsap';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ServiceDetailLayout } from '../components/ServiceDetailLayout';
import { ActivationCapabilityArt, ActivationFormatEmblem } from './ActivationCapabilityArt';
import { ActivationHeroArt } from './ActivationHeroArt';
import { ActivationJourney } from './ActivationJourney';
import { EXPERIENTIAL_CONTENT } from './experientialContent';
import { setupExperientialMotion } from './experientialMotion';
import './experiential.css';

/**
 * Lazy-loaded route module for `/services/experiential-marketing-brand-activations` (`SRV-03`).
 * Reuses the Phase 19/20 service-detail architecture while introducing an orbital brand-experience hero
 * artwork, a 5-stage scroll/pointer-synchronized conceptual journey map, and looped ribbon process SVG.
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
      return setupExperientialMotion({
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
        config={EXPERIENTIAL_CONTENT}
        heroIllustration={<ActivationHeroArt />}
        renderCategoryEmblem={(categoryId) => <ActivationFormatEmblem categoryId={categoryId} />}
        showcaseSlot={
          <ActivationJourney activeStage={activeStage} onSelectStage={handleManualStageSelect} />
        }
        capabilitiesIllustration={<ActivationCapabilityArt />}
      />
    </div>
  );
}
