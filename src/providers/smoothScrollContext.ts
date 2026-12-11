import { createContext } from 'react';

export interface SmoothScrollContextValue {
  isEnabled: boolean;
  scrollTo: (target: number | string | HTMLElement) => void;
  stop: () => void;
  start: () => void;
}

export const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  isEnabled: false,
  scrollTo: () => undefined,
  stop: () => undefined,
  start: () => undefined,
});
