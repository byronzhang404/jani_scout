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
                  Choose the entity and business name. A sole proprietor using an assumed name in Travis
                  County pays a $23 base filing fee for one owner. In-office acknowledgments add $2 each.
                </li>
                <li>
                  A Texas LLC pays $300 to file its certificate of formation (Form 205). An LLC operating
                  under a different name files a $25 assumed-name certificate with the state (Form 503).
                </li>
                <li>Check whether you need an EIN. If you do, apply directly through the IRS for free.</li>
                <li>
                  Check your city and county for activity-specific requirements. Texas does not require a
                  single general state business license, but that does not eliminate local or specialized
                  permits.
                </li>
              </ol>
              <Sources
                items={[
                  sources.travisDba,
                  sources.texasFees,
                  sources.sos,
                  sources.startTexas,
                  sources.austinPermits,
                  sources.irs,
                ]}
              />
            </>
          ),
        },
        {
          id: 'sales-tax',
          title: 'Plan for Texas sales tax',
          content: (
            <>
              <p>
                Routine office, warehouse and restaurant cleaning is generally taxable. For a taxable job,
                collect state and applicable local sales taxes on the amount billed for the service. Apply for
                a Texas sales tax permit before selling taxable services. The permit has no application fee,
                though the Comptroller may require a security bond.
              </p>
              <p>
                Pay tax on equipment and products you use to do the work. For a taxable service, a resale
                certificate can apply to goods you transfer to the customer, such as toilet paper, paper
                towels and hand soap left for their use.
              </p>
              <Callout title="When a customer claims an exemption">
                <p>
                  Ask for documentation that supports the exemption before leaving tax off an invoice. For
                  example, a qualifying exempt organization can issue an exemption certificate for purchases
                  that further its exempt purpose.
                </p>
              </Callout>
              <Sources items={[sources.tax, sources.permit, sources.permitFaq, sources.taxExemption]} />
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
                If you employ staff and choose to operate without workers’ compensation, check Texas’s
                noncoverage reporting and employee notice requirements. For a public bid, verify the
                solicitation’s policy limits, certificate wording and deadline.
              </p>
              <Sources items={[sources.insurance, sources.workerNotices]} />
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
                State guidance and source links reviewed December 7, 2026. Recheck rules and portal
                instructions before you act.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
