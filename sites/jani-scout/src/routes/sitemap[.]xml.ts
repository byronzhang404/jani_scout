import { sitemapXml } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { guidePages } from '~/site/guide-meta';
import site from '../../site.config';

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        sitemapXml(
          site,
          guidePages.map((page) => ({
            path: page.path,
            lastmod: 'lastmod' in page ? page.lastmod : undefined,
          })),
        ),
    },
  },
});
