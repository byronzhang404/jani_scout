import { pageHead } from '@shipwords/core/seo';
import site from '../../site.config';

export const guides = {
  home: {
    path: '/',
    label: 'Start a business',
    title: 'How to Start a Cleaning Business',
    description:
      'Start a commercial cleaning business: follow the startup checklist, learn to price your first job, and find public and private contracts.',
  },
  contracts: {
    path: '/contracts',
    label: 'Find contracts',
    title: 'How to Get Commercial Cleaning Contracts',
    description:
      'Find commercial cleaning contracts through property managers and public bids. Use the bid checklist and a real Texas solicitation as a worked example.',
  },
  pricing: {
    path: '/pricing',
    label: 'Price a job',
    title: 'Commercial Cleaning Pricing: How to Build a Quote',
    description:
      'Build a commercial cleaning quote from labor, supplies, overhead, and gross margin. Follow a worked office example and download the worksheet.',
  },
  rates: {
    path: '/pricing/rates-per-sq-ft',
    label: 'Rates per square foot',
    title: 'Commercial Cleaning Rates per Square Foot',
    description:
      'Convert commercial cleaning prices to a monthly or annual rate per square foot, with a historical Texas contract example and a worked office quote.',
  },
  texas: {
    path: '/texas',
    label: 'Texas guide',
    title: 'How to Start a Cleaning Business in Texas',
    description:
      'Find Texas business registration, sales tax and workers’ compensation guidance for cleaning companies, plus public procurement links.',
  },
  calculator: {
    path: '/calculator',
    label: 'Quote calculator',
    title: 'Commercial Cleaning Quote Calculator',
    description:
      'Use this free commercial cleaning calculator to estimate a quote per visit, per month, and per square foot from your labor, supplies, and margin.',
  },
} as const;

export type GuideKey = keyof typeof guides;
export const guidePages = Object.values(guides);

export function guideHead(key: GuideKey) {
  const { title, description, path } = guides[key];
  return pageHead(site, { title: `${title} | ${site.name}`, description, path });
}
