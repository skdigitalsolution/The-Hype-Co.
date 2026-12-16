import { useEffect } from 'react';
import { COMPANY_CONFIG } from '@/config/company';
import { APP_ROUTES, IMPLEMENTED_SERVICE_SLUGS } from '@/config/routes';
import { SERVICE_CATEGORIES } from '@/data/services';
import type { ServiceSlug } from '@/types/service';

export const SEO_DEFAULTS = {
  title: 'The Hype Co. | Events, Exhibitions & Experiences',
  description:
    'The Hype Co. provides event management, exhibitions, brand activations and production services, from creative concept to on-ground execution.',
  siteName: COMPANY_CONFIG.brandName,
  ogImagePath: '/assets/brand/the-hype-co-og.png',
  ogImageAlt: 'THE HYPE CO. — Events, Exhibitions and Experiences',
} as const;

const DISALLOWED_HOSTS = new Set([
  'localhost',
  '127.0.0.1',
  '::1',
  '0.0.0.0',
  'two26.studio',
  'www.two26.studio',
  'example.com',
  'example.org',
  'your-domain.com',
]);

/**
 * Validates that a configured site origin is a real public HTTPS (or non-local HTTP) domain
 * before emitting canonical, Open Graph URL, or structured-data absolute links.
 */
export function resolveConfirmedSiteUrl(rawUrl: string | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol !== 'https:') return null;
    if (DISALLOWED_HOSTS.has(host) || host.endsWith('.local')) return null;
    return `${parsed.origin}`;
  } catch {
    return null;
  }
}

export function isIndexingEnabled(flag: string | undefined, siteUrl: string | null): boolean {
  return flag === 'true' && siteUrl !== null;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  robots: string;
}

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const siteUrl = resolveConfirmedSiteUrl(import.meta.env.VITE_SITE_URL);
  const allowIndex = isIndexingEnabled(import.meta.env.VITE_ENABLE_INDEXING, siteUrl);

  if (pathname === APP_ROUTES.HOME) {
    return {
      title: SEO_DEFAULTS.title,
      description: SEO_DEFAULTS.description,
      robots: allowIndex ? 'index, follow' : 'noindex, nofollow',
    };
  }

  if (pathname === APP_ROUTES.ABOUT) {
    return {
      title: 'About Us | The Hype Co.',
      description:
        'Learn about The Hype Co. and its approach to event management, exhibitions, brand activations and end-to-end production services.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === APP_ROUTES.WORK) {
    return {
      title: 'Work & Experiences | The Hype Co.',
      description:
        'Explore an illustrative gallery of event environments, exhibitions, celebrations and visual communication across The Hype Co. service categories.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === APP_ROUTES.SERVICES) {
    return {
      title: 'Event & Exhibition Services | The Hype Co.',
      description:
        "Explore The Hype Co.'s event management, exhibitions, brand activations, corporate experiences, weddings, entertainment and integrated communication services.",
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/services/events-live-experiences') {
    return {
      title: 'Events & Live Experiences | The Hype Co.',
      description:
        'Explore event management services from The Hype Co., including corporate events, product launches, conferences, award functions and live experiences.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/services/exhibitions-trade-shows-conferences') {
    return {
      title: 'Exhibitions, Trade Shows & Conferences | The Hype Co.',
      description:
        'Explore exhibition stall design, fabrication, modular displays, trade show coordination, branding and on-site management services from The Hype Co.',
      robots: 'noindex, nofollow',
    };
  }
  if (pathname === '/services/experiential-marketing-brand-activations') {
    return {
      title: 'Experiential Marketing & Brand Activations | The Hype Co.',
      description:
        'Explore experiential marketing, brand activations, promotional experiences and on-ground audience engagement services from The Hype Co.',
      robots: 'noindex, nofollow',
    };
  }
  if (pathname === '/services/mice-corporate-travel') {
    return {
      title: 'MICE & Corporate Travel | The Hype Co.',
      description:
        "Explore The Hype Co.'s MICE and corporate travel services, including meetings, incentives, conferences, exhibitions and corporate experience coordination.",
      robots: 'noindex, nofollow',
    };
  }
  if (pathname === '/services/weddings-social-celebrations') {
    return {
      title: 'Weddings & Social Celebrations | The Hype Co.',
      description:
        "Explore The Hype Co.'s wedding and social celebration services, including creative concepts, design, production and on-ground coordination.",
      robots: 'noindex, nofollow',
    };
  }
  if (pathname === '/services/sports-entertainment') {
    return {
      title: 'Sports & Entertainment | The Hype Co.',
      description:
        "Explore The Hype Co.'s sports and entertainment services, including live events, concert experiences, creative production and on-ground event coordination.",
      robots: 'noindex, nofollow',
    };
  }
  if (pathname === '/services/digital-integrated-communication') {
    return {
      title: 'Digital & Integrated Communication | The Hype Co.',
      description:
        'Explore digital and integrated communication with The Hype Co.: creative concepts, visual direction and coordinated brand presentation shaped around your event brief.',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/services/pr-media-engagement') {
    return {
      title: 'PR & Media Engagement | The Hype Co.',
      description:
        'Explore PR and media engagement with The Hype Co.: creative concepts, presentation design and coordinated event production shaped around your communication brief.',
      robots: 'noindex, nofollow',
    };
  }

  const service = SERVICE_CATEGORIES.find((item) => item.route === pathname);
  return {
    title: service
      ? `${service.title} | ${COMPANY_CONFIG.legalTitle}`
      : `Scheduled Future Page | ${COMPANY_CONFIG.legalTitle}`,
    description: service
      ? `Explore ${service.title} with The Hype Co.: creative planning, production coordination and on-ground execution shaped around your brief.`
      : SEO_DEFAULTS.description,
    robots: 'noindex, nofollow',
  };
}

function upsertMetaTag(name: string, content: string): void {
  if (typeof document === 'undefined') return;
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/**
 * Synchronizes document title, meta description, and route-level robots directives cleanly
 * without emitting fake canonical URLs when no confirmed domain is configured.
 */
export function useRouteSeo(pathname: string): void {
  useEffect(() => {
    const meta = getRouteSeoMeta(pathname);
    document.title = meta.title;
    upsertMetaTag('description', meta.description);
    upsertMetaTag('robots', meta.robots);
    const siteUrl = resolveConfirmedSiteUrl(import.meta.env.VITE_SITE_URL);
    const serviceMatch = SERVICE_CATEGORIES.find((item) => item.route === pathname);
    const implemented =
      pathname === APP_ROUTES.HOME ||
      pathname === APP_ROUTES.ABOUT ||
      pathname === APP_ROUTES.SERVICES ||
      pathname === APP_ROUTES.WORK ||
      (serviceMatch ? IMPLEMENTED_SERVICE_SLUGS.has(serviceMatch.slug as ServiceSlug) : false);
    const canonical = siteUrl && implemented ? siteUrl + (pathname === '/' ? '/' : pathname) : null;
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    } else link?.remove();
    for (const property of ['og:title', 'og:description', 'og:url']) {
      const value =
        property === 'og:title'
          ? meta.title
          : property === 'og:description'
            ? meta.description
            : canonical;
      let tag = document.head.querySelector<HTMLMetaElement>('meta[property="' + property + '"]');
      if (value) {
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('property', property);
          document.head.appendChild(tag);
        }
        tag.content = value;
      } else tag?.remove();
    }
  }, [pathname]);
}
