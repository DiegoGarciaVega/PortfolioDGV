import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

const base = '/PortfolioDGV';

// https://astro.build/config
export default defineConfig({
  site: 'https://diegogarciavega.github.io',
  base,
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'es'] },
  // Astro does not prefix redirect targets with `base`.
  redirects: {
    '/proyectos/': `${base}/es/momentum/proyectos/`,
    '/contribuciones/': `${base}/es/momentum/contribuciones/`,
    '/certificados/': `${base}/es/momentum/certificados/`,
  },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
      filter: (page) => !page.includes('/momentum/'),
    }),
  ],
});
