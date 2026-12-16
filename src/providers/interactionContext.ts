import { createContext, type MouseEvent } from 'react';
import type { ContactMode } from '@/features/contact/contactTypes';
import type { ServiceId } from '@/types/service';

export type PreloaderStatus = 'pending' | 'exiting' | 'ready';

export interface ContactOrigin {
  trigger: HTMLElement | null;
  scrollX: number;
  scrollY: number;
  width: number;
  height: number;
}

export interface ContactActionOptions {
  mode?: ContactMode;
  serviceId?: ServiceId;
  sourceRoute?: string;
  sourceSection?: string;
}

export interface ContactRequest {
  requestId: number;
  mode?: ContactMode;
  serviceId?: ServiceId;
  sourceRoute: string;
  sourceSection: string;
}

export interface ServicePreselectionRequest {
  serviceId: ServiceId;
  nonce: number;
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
  triggerContactAction: (event?: MouseEvent<HTMLElement>, options?: ContactActionOptions) => void;
  contactRequest: ContactRequest | null;
  clearContactRequest: () => void;
  servicePreselection: ServicePreselectionRequest | null;
  clearServicePreselection: () => void;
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
  contactRequest: null,
  clearContactRequest: noop,
  servicePreselection: null,
  clearServicePreselection: noop,
  contactActionCount: 0,
});
