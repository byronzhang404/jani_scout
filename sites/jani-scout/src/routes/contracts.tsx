import { createFileRoute } from '@tanstack/react-router';
import { Callout, GuideArticle, GuideLink, Sources } from '~/site/editorial';
import { guideHead } from '~/site/guide-meta';
import { sources } from '~/site/guide-sources';

export const Route = createFileRoute('/contracts')({
  head: () => guideHead('contracts'),
  component: Contracts,
});

function Contracts() {
  return (
    <GuideArticle
      name="contracts"
      intro="Find work through property managers or public procurement. Use the right checklist for each channel before you spend time pricing a bid."
      related={['pricing', 'texas', 'calculator']}
      sections={[
        {
          id: 'private-customers',
          title: 'Get on a private buyer’s vendor list',
          content: (
            <>
              <p>
                Start with property managers in a service area you can cover consistently. Ask whether the
                manager is accepting new cleaners, when the current contract comes up for review, and whether
                they offer a walkthrough before quoting.
              </p>
              <ol>
                <li>
                  Send a short note with the buildings and shifts you can cover. Ask for the buyer’s preferred
                  vendor process.
                </li>
                <li>
                  Prepare a W-9, proof of insurance, service area and relevant references. Send tax and bank
                  documents only through a verified buyer’s designated process.
                </li>
                <li>
                  After the walkthrough, send a scope and price together. State visit frequency, periodic
                  work, exclusions and who supplies consumables.
                </li>
              </ol>
              <Callout title="A real DFW vendor requirement">
                <p>
                  DFW Property Management lists cleaning services on its vendor application and asks for a
                  W-9, direct deposit authorization, and proof of general liability insurance sent by the
                  insurer. Its listed minimum is $300,000. That is this buyer’s requirement, not a Texas-wide
                  minimum. Windsor, by contrast, says onboarding is invitation-only.
                </p>
              </Callout>
              <Sources items={[sources.dfw, sources.allen, sources.windsor]} />
            </>
          ),
        },
        {
          id: 'public-bids',
          title: 'Find public cleaning bids',
          content: (
            <>
              <p>
                Search Texas state, city, and school-district procurement sites for{' '}
                <strong>janitorial</strong>, <strong>custodial</strong>, and{' '}
                <strong>building cleaning</strong>. Use SAM.gov for federal opportunities. Check the agency’s
                original listing, not just an aggregator, for current status, addenda and the submission
                deadline.
              </p>
              <p>
                If you are looking in one metro, use the{' '}
                <GuideLink name="texas">Texas procurement directory</GuideLink> to check city and
                school-district postings as well as the state portal.
              </p>
              <Sources items={[sources.stateBids, sources.sam]} />
            </>
          ),
        },
        {
          id: 'bid-checklist',
          title: 'Run the bid checklist',
          content: (
            <>
              <ul className="print-checklist">
                <li>Confirm the deadline, delivery channel and any mandatory meeting or walkthrough.</li>
                <li>
                  Confirm the buildings, cleanable area, room types and routine and periodic frequencies.
                </li>
                <li>
                  Check the insurance, security, reference and staffing requirements against what you can
                  supply.
                </li>
                <li>
                  Verify who provides liners, paper products, chemicals and equipment; identify what requires
                  a separate line item.
                </li>
                <li>
                  Use the agency’s price form and units. Account for options, allowances and tax treatment as
                  stated in the solicitation.
                </li>
                <li>
                  Check addenda, signatures and attachments before submission. Save a copy and proof of
                  delivery.
                </li>
              </ul>
              <p>
                <a className="field-button secondary" href="/resources/janitorial-bid-checklist.txt" download>
                  Download the bid checklist
                </a>
              </p>
            </>
          ),
        },
        {
          id: 'matagorda-case',
          title: 'Read a real Texas bid: Matagorda 26-004',
          content: (
            <>
              <p>
                The county’s November 2025 packet covered its courthouse and office building. It listed
                approximately 42,180 and 23,700 square feet respectively, set a pre-bid walkthrough, and
                supplied separate monthly and annual price columns for each building. It also called out
                insurance and employee security checks. A bidder could quote either building or both.
              </p>
              <h3>Courthouse scope by frequency</h3>
              <dl className="directory">
                <div>
                  <dt>Three times per week</dt>
                  <dd>
                    Empty bins and replace liners, clean and restock restrooms, vacuum and spot clean carpet.
                  </dd>
                </div>
                <div>
                  <dt>Weekly</dt>
                  <dd>Clean the entrance glass, restroom doors, mirrors and partitions.</dd>
                </div>
                <div>
                  <dt>Monthly</dt>
                  <dd>Clean interior glass, high ledges and supply and return vents.</dd>
                </div>
                <div>
                  <dt>Supplies</dt>
                  <dd>
                    The contractor provides cleaning supplies and paper products and refills dispensers.
                  </dd>
                </div>
              </dl>
              <p>
                For your next walkthrough, record the area, task, frequency and who supplies consumables for
                each line of your scope. See{' '}
                <a href={`${sources.matagorda.url}#page=9`}>pages 9–11 of the county packet</a> for the full
                specifications. Then use the <GuideLink name="pricing">pricing guide</GuideLink> to estimate
                labor.
              </p>
              <p>
                This solicitation is historical. Item 29 of the December 1, 2025 minutes records the vote to
                award and authorize signing. The minutes do not state the award price.
              </p>
              <Sources items={[sources.matagorda, sources.matagordaMinutes]} />
            </>
          ),
        },
      ]}
    />
  );
}
