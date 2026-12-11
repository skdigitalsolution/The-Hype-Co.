import type { ReactNode } from 'react';
import { registerGsapPlugins } from '@/animations/core/gsap';
import { InteractionProvider } from './InteractionProvider';
import { SmoothScrollProvider } from './SmoothScrollProvider';

registerGsapPlugins();

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SmoothScrollProvider enabled>
      <InteractionProvider>{children}</InteractionProvider>
    </SmoothScrollProvider>
  );
}
