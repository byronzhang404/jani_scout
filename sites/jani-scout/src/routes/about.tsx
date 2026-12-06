import { createFileRoute } from '@tanstack/react-router';
import { GuideArticle, GuideLink } from '~/site/editorial';
import { guideHead, guides } from '~/site/guide-meta';
import { SUPPORT_EMAIL } from '~/site/legal';

export const Route = createFileRoute('/about')({ head: () => guideHead('about'), component: About });

function About() {
  return (
    <GuideArticle
      name="about"
      intro="Jani Scout publishes practical guides for people starting and running a commercial cleaning business in the United States, with Texas as the first state covered."
      related={['home', 'texas', 'pricing']}
      sections={[
        {
          id: 'editorial-credit',
          title: 'Who publishes these guides',
          content: (
            <p>
              The guides are published under the site’s name. We show when we last checked the sources and
              link to the documents we used. The byline does not indicate that a cleaning practitioner, tax
              professional or independent reviewer has signed off on the guide.
            </p>
          ),
        },
        {
          id: 'sources',
          title: 'Where the information comes from',
          content: (
            <>
              <p>
                We link to the agency responsible for filing, taxes or insurance requirements. For public
                bids, we use the buyer’s solicitation for scope and check the award record separately for the
                result. Confirm current requirements with the agency or buyer before you file, invoice or bid.
              </p>
              <p>
                Our <GuideLink name="pricing">pricing guide</GuideLink> identifies the wage source,
                occupation, geography and year. Retail examples link to the item, show the package size and
                record when we checked the price. The quote calculator shows its inputs and uses the same
                calculation as the worked office example.
              </p>
            </>
          ),
        },
        {
          id: 'corrections',
          title: 'Corrections and updates',
          content: (
            <>
              <p>
                To report an error or a changed requirement, email{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Include the guide URL, the passage
                and a link to the current source if you have one.
              </p>
              <p className="verification-note">
                Updated <time dateTime={guides.about.lastmod}>December 7, 2026</time>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
