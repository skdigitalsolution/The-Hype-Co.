import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from '@/components/layout/Header/Header';
import { Preloader } from '@/components/layout/Preloader/Preloader';
import { useInteraction } from '@/hooks/useInteraction';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

/**
 * Reusable global application shell (Phase 06):
 * - Coordinates persistent Header, Preloader curtain, skip navigation, and Lenis reset
 * - Leaves future Footer and Contact Modal slots ready without mounting page-specific chrome prematurely
 * - Sets background inertness appropriately while Preloader or Mobile Drawer is active
 */
export function RootLayout() {
  const { pathname, hash } = useLocation();
  const { isPreloaderActive, isMobileMenuOpen } = useInteraction();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector<HTMLElement>(hash);
      if (target) {
        scrollTo(target);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, scrollTo]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-cream text-brand-black">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Preloader />

      <div inert={isPreloaderActive || undefined}>
        <Header />
      </div>

      <main
        id="main-content"
        inert={isPreloaderActive || isMobileMenuOpen || undefined}
        className="min-w-0 flex-1 overflow-x-clip"
      >
        <Outlet />
      </main>
    </div>
  );
}
