import { createContext, type MouseEvent } from 'react';

export type PreloaderStatus = 'pending' | 'exiting' | 'ready';

export interface ContactOrigin {
  trigger: HTMLElement | null;
  scrollX: number;
  scrollY: number;
  width: number;
  height: number;
}

export interface InteractionContextValue {
  preloaderStatus: PreloaderStatus;
  hasCompletedPreloader: boolean;
  isPreloaderActive: boolean;
  completePreloader: () => void;
  markPreloaderExiting: () => void;
  replayPreloader: () => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  isScrollLocked: boolean;
  activeScrollLocks: ReadonlyArray<string>;
  lockScroll: (ownerId: string) => void;
  unlockScroll: (ownerId: string) => void;
  isContactOpen: boolean;
  closeContact: () => void;
  getContactOrigin: () => ContactOrigin | null;
  triggerContactAction: (event?: MouseEvent<HTMLElement>) => void;
  contactActionCount: number;
}

const noop = () => undefined;

export const InteractionContext = createContext<InteractionContextValue>({
  preloaderStatus: 'ready',
  hasCompletedPreloader: true,
  isPreloaderActive: false,
  completePreloader: noop,
  markPreloaderExiting: noop,
  replayPreloader: noop,
  isMobileMenuOpen: false,
  setMobileMenuOpen: noop,
  toggleMobileMenu: noop,
  isScrollLocked: false,
  activeScrollLocks: [],
  lockScroll: noop,
  unlockScroll: noop,
  isContactOpen: false,
  closeContact: noop,
  getContactOrigin: () => null,
  triggerContactAction: noop,
  contactActionCount: 0,
});
