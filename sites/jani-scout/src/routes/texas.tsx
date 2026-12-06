import { createFileRoute } from '@tanstack/react-router';
import { Callout, GuideArticle, GuideLink, Sources } from '~/site/editorial';
import { guideHead } from '~/site/guide-meta';
import { sources } from '~/site/guide-sources';

export const Route = createFileRoute('/texas')({ head: () => guideHead('texas'), component: Texas });

function Texas() {
  return (
    <GuideArticle
      name="texas"
      intro="Use this Texas checklist before taking your first commercial cleaning job. Verify the rules for the city, customer, and scope you will actually serve."
      related={['home', 'contracts', 'pricing']}
      sections={[
        {
          id: 'registration',
          title: 'Set up the business and check permits',
          content: (
            <>
              <ol>
                <li>
                  Choose the entity and business name. Check the Texas Secretary of State’s filing guidance
                  and confirm any assumed-name filing that applies to your structure.
                </li>
                <li>Check whether you need an EIN. If you do, apply directly through the IRS for free.</li>
                <li>
                  Check your city and county for activity-specific requirements. Texas does not require a
                  single general state business license, but that does not eliminate local or specialized
                  permits.
                </li>
              </ol>
              <Sources items={[sources.startTexas, sources.sos, sources.irs]} />
            </>
          ),
        },
        {
          id: 'sales-tax',
          title: 'Plan for Texas sales tax',
          content: (
            <>
              <p>
                The Texas Comptroller generally treats janitorial and custodial services as taxable. Review
                the cleaning-specific guidance, check whether you need a sales tax permit, and verify the rate
                and treatment before you invoice.
              </p>
              <Callout title="Do not assume every customer is taxed the same way">
                <p>
                  For a customer claiming exemption, confirm the documents you need before leaving tax off an
                  invoice. Specialized or mixed scopes may need separate analysis. This guide is general
                  information, not tax advice.
                </p>
              </Callout>
              <Sources items={[sources.tax, sources.permit]} />
            </>
          ),
        },
        {
          id: 'coverage',
          title: 'Confirm insurance for the work you are bidding',
          content: (
            <>
              <p>
                Ask for the customer’s insurance schedule and confirm it with your agent. Texas does not
                require most private employers to carry workers’ compensation, but the Department of Insurance
                says private employers contracting with government entities must cover employees working on
                those projects. Private customers can also set their own coverage requirements.
              </p>
              <p>
                For a public bid, verify the solicitation’s policy limits, certificate wording and deadline;
                do not assume another contract’s requirements will transfer.
              </p>
              <Sources items={[sources.insurance]} />
            </>
          ),
        },
        {
          id: 'procurement',
          title: 'Find Texas procurement portals',
          content: (
            <>
              <p>
                Check the portals for your service radius rather than relying on a single statewide feed.
                Search each for janitorial, custodial and facility cleaning, then verify status, addenda and
                dates with the issuing agency.
              </p>
              <dl className="directory">
                <div>
                  <dt>Statewide</dt>
                  <dd>
                    <a href={sources.stateBids.url}>{sources.stateBids.label}</a>
                  </dd>
                </div>
                <div>
                  <dt>Dallas</dt>
                  <dd>
                    <a href={sources.dallas.url}>{sources.dallas.label}</a>
                  </dd>
                </div>
                <div>
                  <dt>Houston</dt>
                  <dd>
                    <a href={sources.houston.url}>{sources.houston.label}</a>
                  </dd>
                </div>
                <div>
                  <dt>Austin and nearby schools</dt>
                  <dd>
                    <a href={sources.austin.url}>{sources.austin.label}</a> ·{' '}
                    <a href={sources.austinSchools.url}>{sources.austinSchools.label}</a>
                  </dd>
                </div>
              </dl>
              <p>
                Found a suitable posting? Run the{' '}
                <GuideLink name="contracts">commercial cleaning bid checklist</GuideLink> before estimating
                the job.
              </p>
              <p className="verification-note">
                State guidance and source links reviewed December 2026. Recheck rules and portal instructions
                before you act.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
