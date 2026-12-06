import { llmsTxt } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { guidePages } from '~/site/guide-meta';
import site from '../../site.config';

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () =>
        llmsTxt(
          site,
          'An English field guide for starting, pricing and finding commercial cleaning work, with a focus on Texas.',
          guidePages,
        ),
    },
  },
});
