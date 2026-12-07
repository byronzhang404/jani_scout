import { absoluteUrl, pageHead } from '@shipwords/core/seo';
import site from '../../site.config';

const updated = '2026-12-07';

export const guides = {
  home: {
    path: '/',
    lastmod: updated,
    label: 'Start a business',
    title: 'How to Start a Cleaning Business',
    description:
      'Start a commercial cleaning business with a downloadable checklist, an Austin startup cost example, and a worked quote for your first office job.',
  },
  contracts: {
    path: '/contracts',
    lastmod: updated,
    label: 'Find contracts',
    title: 'How to Get Commercial Cleaning Contracts',
    description:
      'Find commercial cleaning contracts through property managers and public bids. Use the bid checklist and a real Texas solicitation as a worked example.',
  },
  pricing: {
    path: '/pricing',
    lastmod: updated,
    label: 'Price a job',
    title: 'Commercial Cleaning Pricing: How to Build a Quote',
    description:
      'Build a commercial cleaning quote from labor, supplies, overhead, and gross margin. Follow a worked office example and download the worksheet.',
  },
  rates: {
    path: '/pricing/rates-per-sq-ft',
    lastmod: updated,
    label: 'Rates per square foot',
    title: 'Commercial Cleaning Rates per Square Foot',
    description:
      'Convert commercial cleaning prices to a monthly or annual rate per square foot, with a historical Texas contract example and a worked office quote.',
  },
  texas: {
    path: '/texas',
    lastmod: updated,
    label: 'Texas guide',
    title: 'How to Start a Cleaning Business in Texas',
    description:
      'Find Texas business registration, sales tax and workers’ compensation guidance for cleaning companies, plus public procurement links.',
  },
  about: {
    path: '/about',
    lastmod: updated,
    label: 'About',
    title: 'About Jani Scout and Our Sources',
    description:
      'Learn how Jani Scout sources commercial cleaning guides, builds estimates, and handles corrections.',
  },
  calculator: {
    path: '/calculator',
    lastmod: updated,
    label: 'Quote calculator',
    title: 'Commercial Cleaning Quote Calculator',
    description:
      'Use this free commercial cleaning calculator to estimate a quote per visit, per month, and per square foot from your labor, supplies, and margin.',
  },
} as const;

export type GuideKey = keyof typeof guides;
export const guidePages = Object.values(guides);

const articleAuthor = {
  '@type': 'Organization',
  name: site.name,
  url: absoluteUrl(site, guides.about.path),
};

const sourceReviewDates: Partial<Record<GuideKey, string>> = {
  home: updated,
  contracts: updated,
  pricing: updated,
  rates: '2026-12-06',
  texas: updated,
  calculator: '2026-12-07',
};

export function getArticleCredit(key: GuideKey) {
  const dateReviewed = sourceReviewDates[key];
  return dateReviewed ? { author: articleAuthor, datePublished: '2026-12-06', dateReviewed } : undefined;
}

export function guideHead(key: GuideKey, additionalJsonLd: readonly Record<string, unknown>[] = []) {
  const guide = guides[key];
  const { title, description, path } = guide;
  const url = absoluteUrl(site, path);
  const jsonLd: Record<string, unknown>[] = [];
  const credit = getArticleCredit(key);

  if (key !== 'home') {
    const trail: { name: string; path: string }[] = [{ name: 'Home', path: guides.home.path }];
    if (key === 'rates') trail.push({ name: 'Pricing', path: guides.pricing.path });
    trail.push({ name: guides[key].label, path });
    jsonLd.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(({ name, path }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: absoluteUrl(site, path),
      })),
    });
  }

  if (key === 'calculator') {
    jsonLd.push({
      '@type': 'WebApplication',
      name: title,
      description,
      url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    });
  } else if (credit) {
    jsonLd.push({
      '@type': 'Article',
      headline: title,
      description,
      mainEntityOfPage: url,
      author: credit.author,
      datePublished: credit.datePublished,
      publisher: { '@type': 'Organization', name: site.name, url: site.url },
      dateModified: guide.lastmod,
    });
  }

  return pageHead(site, {
    title: `${title} | ${site.name}`,
    description,
    path,
    jsonLd: [...jsonLd, ...additionalJsonLd],
  });
}
