import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { MouseEvent } from 'react';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import {
  InteractionContext,
  type ContactActionOptions,
  type ContactOrigin,
  type InteractionContextValue,
  type PreloaderStatus,
  type ServicePreselectionRequest,
} from './interactionContext';

/**
 * Document-lifecycle intro ownership flag (freshly initialized per full document load / reload,
 * unaffected by React StrictMode remounts or internal React Router navigation).
 */
let documentIntroCompleted = false;
const LEGACY_PRELOADER_SESSION_KEY = 'the-hype-co-preloader-seen';

function readInitialPreloaderStatus(): PreloaderStatus {
  if (typeof window === 'undefined') {
    return 'ready';
  }
  try {
    window.sessionStorage.removeItem(LEGACY_PRELOADER_SESSION_KEY);
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
  return documentIntroCompleted ? 'ready' : 'pending';
}

interface InteractionProviderProps {
  children: ReactNode;
}

/**
 * Coordinates global interaction state across Preloader, Mobile Navigation,
 * ref-counted Scroll Locks (synced with Lenis & DOM overflow), and the global CTA trigger.
 */
export function InteractionProvider({ children }: InteractionProviderProps) {
  const { stop, start, isEnabled } = useSmoothScroll();
  const [preloaderStatus, setPreloaderStatus] = useState<PreloaderStatus>(
    readInitialPreloaderStatus,
  );
  const [isMobileMenuOpen, setMobileMenuOpenState] = useState(false);
  const [activeScrollLocks, setActiveScrollLocks] = useState<ReadonlyArray<string>>([]);
  const [contactActionCount, setContactActionCount] = useState(0);
  const [isContactOpen, setContactOpen] = useState(false);
  const [servicePreselection, setServicePreselection] = useState<ServicePreselectionRequest | null>(
    null,
  );
  const contactOrigin = useRef<ContactOrigin | null>(null);
  const locksRef = useRef<Set<string>>(new Set());
  const preselectNonceRef = useRef(0);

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
  }, [activeScrollLocks, isEnabled, start, stop]);

  const markPreloaderExiting = useCallback(() => {
    setPreloaderStatus((prev) => (prev === 'pending' ? 'exiting' : prev));
  }, []);

  const completePreloader = useCallback(() => {
    documentIntroCompleted = true;
    setPreloaderStatus('ready');
    unlockScroll('preloader');
  }, [unlockScroll]);

  const replayPreloader = useCallback(() => {
    documentIntroCompleted = false;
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

  const closeContact = useCallback(() => setContactOpen(false), []);
  const clearServicePreselection = useCallback(() => setServicePreselection(null), []);
  const getContactOrigin = useCallback(() => contactOrigin.current, []);

  const triggerContactAction = useCallback(
    (event?: MouseEvent<HTMLElement>, options?: ContactActionOptions) => {
      if (preloaderStatus !== 'ready') return;

      if (options?.serviceId) {
        const nextId = options.serviceId;
        preselectNonceRef.current += 1;
        setServicePreselection({
          serviceId: nextId,
          nonce: preselectNonceRef.current,
        });
      }

      // Keep the original focus target when the overlay reverses its exit.
      if (!locksRef.current.has('contact-modal')) {
        const focused = document.activeElement;
        contactOrigin.current = {
          trigger: isMobileMenuOpen
            ? document.querySelector<HTMLElement>('.hype-mobile-toggle')
            : (event?.currentTarget ?? (focused instanceof HTMLElement ? focused : null)),
          scrollX: window.scrollX,
          scrollY: window.scrollY,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      }

      lockScroll('contact-modal');
      setMobileMenuOpenState(false);
      setContactOpen(true);
      setContactActionCount((count) => count + 1);
    },
    [isMobileMenuOpen, lockScroll, preloaderStatus],
  );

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
      isContactOpen,
      closeContact,
      getContactOrigin,
      triggerContactAction,
      servicePreselection,
      clearServicePreselection,
      contactActionCount,
    }),
    [
      activeScrollLocks,
      clearServicePreselection,
      completePreloader,
      contactActionCount,
      closeContact,
      getContactOrigin,
      isContactOpen,
      isMobileMenuOpen,
      lockScroll,
      markPreloaderExiting,
      preloaderStatus,
      replayPreloader,
      servicePreselection,
      setMobileMenuOpen,
      toggleMobileMenu,
      triggerContactAction,
      unlockScroll,
    ],
  );

  return <InteractionContext.Provider value={value}>{children}</InteractionContext.Provider>;
}
