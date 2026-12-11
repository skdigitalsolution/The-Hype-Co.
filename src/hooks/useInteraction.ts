import { useContext } from 'react';
import { InteractionContext, type InteractionContextValue } from '@/providers/interactionContext';

export function useInteraction(): InteractionContextValue {
  return useContext(InteractionContext);
}
