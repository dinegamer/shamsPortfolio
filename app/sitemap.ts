import type { MetadataRoute } from 'next';
import { projectSlugs, siteUrl } from '@/lib/portfolio-content';
import { serviceSlugs } from '@/lib/service-content';
import { maintenanceBamakoPath } from '@/lib/service-routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-10-31');
  const offerUpdatedOn20261201 = new Set(['', '/shamsi-digital', '/services/creation-application-sur-mesure-mali', '/services/developpement-application-mali']);
  const evidenceUpdatedOn20261129 = new Set([
    '/services/consultant-informatique-bamako',
    '/services/kalansup-universites'
  ]);
  const locales = ['fr', 'en'] as const;
  const paths = [
    '',
    '/about',
    '/shamsi-digital',
    '/mentions-legales',
    '/guides/choisir-consultant-informatique-mali',
    '/guides/file-attente-clinique-mali',
    ...serviceSlugs.map((slug) => `/services/${slug}`),
    ...projectSlugs.map((slug) => `/projects/${slug}`)
  ];

  return locales.flatMap((locale) =>
    (locale === 'fr' ? [...paths, maintenanceBamakoPath] : paths).map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: offerUpdatedOn20261201.has(path)
        ? new Date('2026-12-01')
        : path.startsWith('/guides/') || evidenceUpdatedOn20261129.has(path)
        ? new Date('2026-11-29')
        : path === '/projects/kalansup' || path === maintenanceBamakoPath
        ? new Date('2026-11-27')
        : path === '/about' ? lastModified : new Date('2026-11-08'),
      changeFrequency: path ? ('monthly' as const) : ('weekly' as const),
      priority: path ? 0.8 : 1
    }))
  );
}
