import path from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const DISALLOWED_CANONICAL_HOSTS = new Set([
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

function validatePublicSiteOrigin(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol !== 'https:') return null;
    if (DISALLOWED_CANONICAL_HOSTS.has(host) || host.endsWith('.local')) return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

function seoHtmlTransformPlugin(siteOrigin: string | null, enableIndexing: boolean): Plugin {
  return {
    name: 'the-hype-co-seo-transform',
    transformIndexHtml(html) {
      const robotsDirective = enableIndexing && siteOrigin ? 'index, follow' : 'noindex, nofollow';

      let output = html.replace(
        '<meta name="robots" content="noindex, nofollow" />',
        `<meta name="robots" content="${robotsDirective}" />`,
      );

      if (!siteOrigin) {
        return output;
      }

      const canonicalUrl = `${siteOrigin}/`;
      const ogImageUrl = `${siteOrigin}/assets/brand/the-hype-co-og.png`;
      const logoUrl = `${siteOrigin}/assets/brand/optimized/the-hype-co-logo-800w.webp`;

      const jsonLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: 'THE HYPE CO.',
            url: canonicalUrl,
            logo: logoUrl,
            telephone: '+91 9820605638',
            email: 'connectjavedkshaikh@gmail.com',
            areaServed: 'Maharashtra, India',
          },
          {
            '@type': 'WebSite',
            name: 'THE HYPE CO.',
            url: canonicalUrl,
          },
        ],
      });

      const tags = [
        `    <link rel="canonical" href="${canonicalUrl}" />`,
        `    <meta property="og:url" content="${canonicalUrl}" />`,
        `    <meta property="og:image" content="${ogImageUrl}" />`,
        `    <meta property="og:image:width" content="1200" />`,
        `    <meta property="og:image:height" content="630" />`,
        `    <meta property="og:image:alt" content="THE HYPE CO. — Events, Exhibitions and Experiences" />`,
        `    <meta name="twitter:image" content="${ogImageUrl}" />`,
        `    <script type="application/ld+json">${jsonLd}</script>`,
      ].join('\n');

      output = output.replace('  </head>', `${tags}\n  </head>`);
      return output;
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, '');
  const siteOrigin = validatePublicSiteOrigin(env.VITE_SITE_URL);
  const enableIndexing = env.VITE_ENABLE_INDEXING === 'true';

  return {
    plugins: [react(), tailwindcss(), seoHtmlTransformPlugin(siteOrigin, enableIndexing)],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (
              id.includes('node_modules/react') ||
              id.includes('node_modules/react-dom') ||
              id.includes('node_modules/react-router')
            ) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap')) {
              return 'vendor-gsap';
            }
            if (id.includes('node_modules/lenis')) {
              return 'vendor-lenis';
            }
            return undefined;
          },
        },
      },
    },
  };
});
