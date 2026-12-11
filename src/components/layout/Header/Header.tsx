import { useRef } from 'react';
import { Link } from 'react-router';
import { COMPANY_CONFIG } from '@/config/company';
import { APP_ROUTES } from '@/config/routes';
import { BRAND_ASSETS } from '@/data/assets';
import { useInteraction } from '@/hooks/useInteraction';
import { DesktopNavigation } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';

/**
 * Persistent top-level global application header.
 * Coordinates DesktopNavigation (>= 768px) and mobile bar + drawer (< 768px).
 */
export function Header() {
  const { isMobileMenuOpen, toggleMobileMenu, setMobileMenuOpen } = useInteraction();
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <header className="hype-header">
        <div className="hype-container-wide">
          {/* Desktop & Tablet Horizontal 3-Zone Bar (>= 768px) */}
          <DesktopNavigation />

          {/* Mobile Compact Header Bar (< 768px) */}
          <div className="hype-header-inner flex items-center justify-between md:hidden">
            <Link
              to={APP_ROUTES.HOME}
              onClick={() => setMobileMenuOpen(false)}
              aria-label={`${COMPANY_CONFIG.brandName} — Home`}
              className="hype-header-zone hype-header-logo-badge"
            >
              <img
                src={BRAND_ASSETS.variants[400].url}
                width={400}
                height={400}
                alt={COMPANY_CONFIG.brandName}
                decoding="async"
                className="h-full w-full object-contain"
              />
            </Link>

            <button
              ref={mobileToggleRef}
              type="button"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="hype-header-zone hype-mobile-toggle"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                className="h-5 w-5 icon-stroke stroke-current"
              >
                {isMobileMenuOpen ? (
                  <>
                    <path d="M6 6L18 18" />
                    <path d="M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M5 8.5H15.5C17.4 8.5 19 10.1 19 12C19 13.9 17.4 15.5 15.5 15.5H5" />
                    <path d="M5 12H11" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation triggerRef={mobileToggleRef} />
    </>
  );
}
