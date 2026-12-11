import { useContext } from 'react';
import {
  SmoothScrollContext,
  type SmoothScrollContextValue,
} from '@/providers/smoothScrollContext';

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}
