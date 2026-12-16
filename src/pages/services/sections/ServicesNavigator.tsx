import { useCallback, useEffect, type RefObject } from 'react';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ServiceId } from '@/types/service';
import { SERVICES_FEATURE_LIST } from '../data/servicesPageContent';

interface ServicesNavigatorProps {
  activeServiceId: ServiceId;
  onSelectService: (serviceId: ServiceId) => void;
  navRef: RefObject<HTMLElement | null>;
}

/**
 * Sticky editorial index of all eight canonical services (`SRV-01`..`SRV-08`).
 * Coordinates smooth anchor scrolling with Lenis while respecting fixed-header height offsets
 * and prefers-reduced-motion instant jumps.
 */
export function ServicesNavigator({
  activeServiceId,
  onSelectService,
  navRef,
}: ServicesNavigatorProps) {
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const track = navRef.current?.querySelector<HTMLElement>('.services-navigator-inner');
    const active = track?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!track || !active) return;
    const item = active.getBoundingClientRect();
    const viewport = track.getBoundingClientRect();
    if (item.left < viewport.left || item.right > viewport.right) {
      track.scrollTo({
        left: track.scrollLeft + item.left - viewport.left - (viewport.width - item.width) / 2,
        behavior: reducedMotion ? 'instant' : 'smooth',
      });
    }
  }, [activeServiceId, navRef, reducedMotion]);

  const handleNavigate = useCallback(
    (serviceId: ServiceId) => {
      onSelectService(serviceId);
      const targetId = `service-${serviceId.toLowerCase()}`;
      const target = document.getElementById(targetId);
      if (!target) return;

      const headerHeight =
        document.querySelector<HTMLElement>('.hype-header')?.getBoundingClientRect().height ?? 84;
      const barHeight = navRef.current?.getBoundingClientRect().height ?? 56;
      const totalOffset = Math.round(headerHeight + barHeight + 20);
      const targetY = Math.max(
        0,
        window.scrollY + target.getBoundingClientRect().top - totalOffset,
      );

      if (reducedMotion) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      } else {
        scrollTo(targetY);
      }
    },
    [navRef, onSelectService, reducedMotion, scrollTo],
  );

  return (
    <nav ref={navRef} className="services-navigator" aria-label="Service categories index">
      <div className="services-navigator-inner">
        {SERVICES_FEATURE_LIST.map((item) => {
          const isActive = activeServiceId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`services-nav-pill${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'location' : undefined}
              aria-label={`View ${item.category.title}`}
              onClick={() => handleNavigate(item.id)}
            >
              <span className="services-nav-num">{item.orderLabel}</span>
              <span>{item.shortTitle}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
