import { Link } from 'react-router';
import { MagneticCTA } from '@/components/ui/MagneticCTA';
import { COMPANY_CONFIG } from '@/config/company';
import { HEADER_META_TEXT, PRIMARY_NAV_ITEMS } from '@/config/navigation';
import { APP_ROUTES } from '@/config/routes';
import { BRAND_ASSETS } from '@/data/assets';
import { useInteraction } from '@/hooks/useInteraction';
import { NavigationLink } from './NavigationLink';

/**
 * Persistent 3-zone desktop header (>= 768px) faithful to Two26 Studio:
 * - Left: Horizontal cream pill links with DrawSVG hover sweeps
 * - Center: Original square black-background logo inside dark rounded badge
 * - Right: Confirmed regional availability note (>= 992px) + Magnetic Let's Talk CTA
 */
export function DesktopNavigation() {
  const { triggerContactAction } = useInteraction();

  return (
    <div className="hype-header-inner hype-header-desktop-grid hidden md:grid">
      {/* Left Navigation Zone */}
      <nav aria-label="Primary navigation" className="hype-header-zone flex items-center gap-1.5">
        {PRIMARY_NAV_ITEMS.map((item) => (
          <NavigationLink key={item.to} item={item} />
        ))}
      </nav>

      {/* Center Brand Zone */}
      <div className="hype-header-zone flex items-center justify-center">
        <Link
          to={APP_ROUTES.HOME}
          aria-label={`${COMPANY_CONFIG.brandName} — Home`}
          className="hype-header-logo-badge"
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
      </div>

      {/* Right Action Zone */}
      <div className="hype-header-zone flex items-center justify-end gap-4">
        <div className="hidden text-right leading-tight desktop:block">
          <p className="type-caption font-medium text-[var(--color-text-primary)]">
            {HEADER_META_TEXT.eyebrow}
          </p>
          <p className="type-caption text-[var(--color-text-muted)]">{HEADER_META_TEXT.location}</p>
        </div>

        <MagneticCTA
          label={HEADER_META_TEXT.ctaLabel}
          onClick={triggerContactAction}
          ariaLabel={`${HEADER_META_TEXT.ctaLabel} — Email ${COMPANY_CONFIG.contact.email}`}
          size="nav"
        />
      </div>
    </div>
  );
}
