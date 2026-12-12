import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { ContactModal } from '@/components/contact/ContactModal';
import { Header } from '@/components/layout/Header/Header';
import { Preloader } from '@/components/layout/Preloader/Preloader';
import { useRouteSeo } from '@/config/seo';
import { useInteraction } from '@/hooks/useInteraction';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

/**
 * Reusable global application shell (Phase 06):
 * - Coordinates persistent Header, Preloader curtain, skip navigation, and Lenis reset
 * - Mounts the shared contact overlay beside page content
 * - Sets background inertness appropriately while Preloader or Mobile Drawer is active
 */
export function RootLayout() {
  const { pathname, hash } = useLocation();
  const { isPreloaderActive, isMobileMenuOpen } = useInteraction();
  const { scrollTo } = useSmoothScroll();

  useRouteSeo(pathname);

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
        tabIndex={-1}
        inert={isPreloaderActive || isMobileMenuOpen || undefined}
        className="min-w-0 flex-1 overflow-x-clip"
      >
        <Outlet />
      </main>
      <ContactModal />
    </div>
  );
}
