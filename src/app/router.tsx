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
      element: <RootLayout />,
      children: [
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
