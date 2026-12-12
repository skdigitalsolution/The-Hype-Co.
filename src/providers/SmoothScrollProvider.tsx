import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { createLenisController, type SmoothScrollController } from '@/animations/core/lenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SmoothScrollContext, type SmoothScrollContextValue } from './smoothScrollContext';

interface SmoothScrollProviderProps {
  children: ReactNode;
  enabled?: boolean;
}

/**
 * Single-instance Lenis smooth-scroll provider integrated with GSAP ScrollTrigger.
 * Automatically falls back to native browser scrolling when prefers-reduced-motion is active.
 */
export function SmoothScrollProvider({ children, enabled = true }: SmoothScrollProviderProps) {
  const prefersReducedMotion = useReducedMotion();
  const controllerRef = useRef<SmoothScrollController | null>(null);
  const active = enabled && !prefersReducedMotion;

  useEffect(() => {
    if (!active) {
      return;
    }

    const controller = createLenisController();
    controllerRef.current = controller;
    if (document.documentElement.classList.contains('hype-scroll-locked')) controller.lenis.stop();

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
  }, [active]);

  const scrollTo = useCallback<SmoothScrollContextValue['scrollTo']>((target) => {
    if (controllerRef.current) {
      controllerRef.current.lenis.scrollTo(target);
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView();
    } else {
      target.scrollIntoView();
    }
  }, []);
  const stop = useCallback(() => controllerRef.current?.lenis.stop(), []);
  const start = useCallback(() => controllerRef.current?.lenis.start(), []);
  const value = useMemo<SmoothScrollContextValue>(
    () => ({ isEnabled: active, scrollTo, stop, start }),
    [active, scrollTo, start, stop],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
