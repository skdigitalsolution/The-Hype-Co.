import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { COMPANY_CONFIG } from '@/config/company';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import {
  InteractionContext,
  type InteractionContextValue,
  type PreloaderStatus,
} from './interactionContext';

export const PRELOADER_SESSION_KEY = 'the-hype-co-preloader-seen';

function readInitialPreloaderStatus(): PreloaderStatus {
  if (typeof window === 'undefined') {
    return 'ready';
  }
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === 'true' ? 'ready' : 'pending';
  } catch {
    return 'pending';
  }
}

interface InteractionProviderProps {
  children: ReactNode;
}

/**
 * Coordinates global interaction state across Preloader, Mobile Navigation,
 * ref-counted Scroll Locks (synced with Lenis & DOM overflow), and the global CTA trigger.
 */
export function InteractionProvider({ children }: InteractionProviderProps) {
  const { stop, start } = useSmoothScroll();
  const [preloaderStatus, setPreloaderStatus] = useState<PreloaderStatus>(
    readInitialPreloaderStatus,
  );
  const [isMobileMenuOpen, setMobileMenuOpenState] = useState(false);
  const [activeScrollLocks, setActiveScrollLocks] = useState<ReadonlyArray<string>>([]);
  const [contactActionCount, setContactActionCount] = useState(0);
  const locksRef = useRef<Set<string>>(new Set());

  const syncScrollLockState = useCallback(() => {
    const owners = Array.from(locksRef.current);
    setActiveScrollLocks(owners);

    const locked = owners.length > 0;
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('hype-scroll-locked', locked);
      document.body.classList.toggle('hype-scroll-locked', locked);
    }

    if (locked) {
      stop();
    } else {
      start();
    }
  }, [start, stop]);

  const lockScroll = useCallback(
    (ownerId: string) => {
      if (!locksRef.current.has(ownerId)) {
        locksRef.current.add(ownerId);
        syncScrollLockState();
      }
    },
    [syncScrollLockState],
  );

  const unlockScroll = useCallback(
    (ownerId: string) => {
      if (locksRef.current.delete(ownerId)) {
        syncScrollLockState();
      }
    },
    [syncScrollLockState],
  );

  // Release any leftover locks gracefully on unmount
  useEffect(() => {
    const locks = locksRef.current;
    return () => {
      locks.clear();
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('hype-scroll-locked');
        document.body.classList.remove('hype-scroll-locked');
      }
      start();
    };
  }, [start]);

  // Re-apply Lenis stop/start if Lenis instance initializes after reduced-motion/enabled toggle
  useEffect(() => {
    if (locksRef.current.size > 0) {
      stop();
    } else {
      start();
    }
  }, [activeScrollLocks, start, stop]);

  const markPreloaderExiting = useCallback(() => {
    setPreloaderStatus((prev) => (prev === 'pending' ? 'exiting' : prev));
  }, []);

  const completePreloader = useCallback(() => {
    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, 'true');
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
    setPreloaderStatus('ready');
    unlockScroll('preloader');
  }, [unlockScroll]);

  const replayPreloader = useCallback(() => {
    try {
      window.sessionStorage.removeItem(PRELOADER_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setMobileMenuOpenState(false);
    unlockScroll('mobile-menu');
    setPreloaderStatus('pending');
  }, [unlockScroll]);

  const setMobileMenuOpen = useCallback((open: boolean) => {
    setMobileMenuOpenState(open);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpenState((prev) => !prev);
  }, []);

  /**
   * Temporary functional CTA destination during Phase 06 until the approved
   * full-screen orange contact modal is built in its dedicated phase.
   */
  const triggerContactAction = useCallback(() => {
    setContactActionCount((count) => count + 1);
    if (typeof window !== 'undefined') {
      const subject = encodeURIComponent(`Project Inquiry — ${COMPANY_CONFIG.brandName}`);
      window.location.href = `${COMPANY_CONFIG.contact.emailHref}?subject=${subject}`;
    }
  }, []);

  const value = useMemo<InteractionContextValue>(
    () => ({
      preloaderStatus,
      hasCompletedPreloader: preloaderStatus === 'ready',
      isPreloaderActive: preloaderStatus !== 'ready',
      completePreloader,
      markPreloaderExiting,
      replayPreloader,
      isMobileMenuOpen,
      setMobileMenuOpen,
      toggleMobileMenu,
      isScrollLocked: activeScrollLocks.length > 0,
      activeScrollLocks,
      lockScroll,
      unlockScroll,
      triggerContactAction,
      contactActionCount,
    }),
    [
      activeScrollLocks,
      completePreloader,
      contactActionCount,
      isMobileMenuOpen,
      lockScroll,
      markPreloaderExiting,
      preloaderStatus,
      replayPreloader,
      setMobileMenuOpen,
      toggleMobileMenu,
      triggerContactAction,
      unlockScroll,
    ],
  );

  return <InteractionContext.Provider value={value}>{children}</InteractionContext.Provider>;
}
