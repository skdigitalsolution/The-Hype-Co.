import { useEffect, useMemo, useRef, type ReactNode } from 'react';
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

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
  }, [active]);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      isEnabled: active,
      scrollTo: (target) => {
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
      },
      stop: () => {
        controllerRef.current?.lenis.stop();
      },
      start: () => {
        controllerRef.current?.lenis.start();
      },
    }),
    [active],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
