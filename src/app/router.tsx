import { createBrowserRouter } from 'react-router';
import { NotFoundFallback } from '@/components/common/NotFoundFallback';
import { APP_ROUTES } from '@/config/routes';
import { RootLayout } from '@/layouts/RootLayout';
import { DesignSystemPage } from '@/pages/development/DesignSystemPage';
import { HomePage } from '@/pages/home/HomePage';

/**
 * Routing Configuration.
 * Mounts persistent RootLayout shell (Header, Preloader, Lenis coordination) over `/`.
 * Preserves DesignSystemPage cleanly under a dev-only route without shipping dev specimens
 * as public navigation items.
 */
export const appRouter = createBrowserRouter(
  [
    {
      path: APP_ROUTES.HOME,
      hydrateFallbackElement: (
        <div role="status" className="min-h-screen bg-brand-cream p-8">
          Loading The Hype Co.
        </div>
      ),
      element: <RootLayout />,
      children: [
        {
          path: 'work',
          lazy: () => import('@/pages/work/WorkPage'),
        },
        {
          path: 'about',
          lazy: () => import('@/pages/about/AboutPage'),
        },
        {
          path: 'services',
          lazy: () => import('@/pages/services/ServicesPage'),
        },
        {
          path: 'services/events-live-experiences',
          lazy: () =>
            import('@/pages/service-detail/events-live-experiences/EventsLiveExperiencesPage'),
        },
        {
          path: 'services/exhibitions-trade-shows-conferences',
          lazy: () =>
            import('@/pages/service-detail/exhibitions-trade-shows-conferences/ExhibitionsTradeShowsPage'),
        },
        {
          path: 'services/experiential-marketing-brand-activations',
          lazy: () =>
            import('@/pages/service-detail/experiential-marketing-brand-activations/ExperientialMarketingPage'),
        },
        {
          path: 'services/mice-corporate-travel',
          lazy: () =>
            import('@/pages/service-detail/mice-corporate-travel/MiceCorporateTravelPage'),
        },
        {
          path: 'services/weddings-social-celebrations',
          lazy: () =>
            import('@/pages/service-detail/weddings-social-celebrations/WeddingsSocialPage'),
        },
        {
          path: 'services/sports-entertainment',
          lazy: () => import('@/pages/service-detail/sports-entertainment/SportsEntertainmentPage'),
        },
        {
          path: 'services/digital-integrated-communication',
          lazy: () =>
            import('@/pages/service-detail/digital-integrated-communication/DigitalVisualPage'),
        },
        {
          path: 'services/pr-media-engagement',
          lazy: () => import('@/pages/service-detail/pr-media-engagement/PrMediaPage'),
        },
        {
          index: true,
          element: <HomePage />,
        },
        ...(import.meta.env.DEV
          ? [
              {
                path: 'dev/design-system',
                element: <DesignSystemPage />,
              },
            ]
          : []),
        {
          path: '*',
          element: <NotFoundFallback />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
