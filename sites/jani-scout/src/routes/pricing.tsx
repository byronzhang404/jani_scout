import { createFileRoute } from '@tanstack/react-router';
import { Callout, ExampleQuote, GuideArticle, GuideLink, Sources } from '~/site/editorial';
import { guideHead } from '~/site/guide-meta';
import { sources } from '~/site/guide-sources';

export const Route = createFileRoute('/pricing')({ head: () => guideHead('pricing'), component: Pricing });

function Pricing() {
  return (
    <GuideArticle
      name="pricing"
      intro="Build the quote from the work you need to do, not from a national price range. Estimate one visit first, then turn it into a recurring quote."
      action={
        <a className="field-button" href="/resources/commercial-cleaning-quote.csv" download>
          Download the quote worksheet
        </a>
      }
      related={['rates', 'calculator', 'contracts']}
      sections={[
        {
          id: 'scope',
          title: 'Walk the site and define the scope',
          content: (
            <>
              <p>
                Write down the cleanable area, ceiling or floor restrictions, access hours, public traffic,
                restrooms, floor types and security procedures. Agree what gets done every visit and what gets
                done weekly, monthly or only on request.
              </p>
              <p>
                Estimate labor in <strong>person-hours</strong>. Two cleaners working for 90 minutes is three
                labor hours. Track the first few visits against your estimate, then use those observations for
                the next job. Use the <a href="/contracts#matagorda-case">Matagorda scope example</a> to see
                how a buyer lists frequencies and assigns supplies.
              </p>
            </>
          ),
        },
        {
          id: 'costs',
          title: 'Add labor, supplies and overhead',
          content: (
            <>
              <ol>
                <li>
                  <strong>Loaded labor:</strong> labor hours × base hourly wage × (1 + employer burden). Use
                  your actual employer-paid costs where possible.
                </li>
                <li>
                  <strong>Supplies:</strong> multiply units used per visit by your delivered unit costs. For
                  example, a publicly listed $29.99 case of 50 Lavex liners is about $0.60 each before
                  shipping and tax. Confirm whether the client supplies liners or restroom stock.
                </li>
                <li>
                  <strong>Overhead:</strong> allocate the visit’s share of equipment, travel, supervision and
                  administration. Avoid counting the same item in both burden and overhead.
                </li>
              </ol>
              <Callout title="Texas wage reference, not a billing rate">
                <p>
                  Texas Workforce Commission’s 2025 hourly medians for janitors and cleaners (SOC 37-2011)
                  were $17.75 in the Austin metro, $16.76 in Dallas–Fort Worth, $14.74 in Houston and $15.87
                  statewide. These are wages, not loaded costs, suggested pay or prices charged to clients.
                </p>
              </Callout>
              <Sources items={[sources.wages, sources.liners]} />
            </>
          ),
        },
        {
          id: 'margin',
          title: 'Set a price from gross margin',
          content: (
            <>
              <p className="formula">Quote price = included cost ÷ (1 − target margin)</p>
              <p>
                Use 0.25 in the formula for a 25% target. Multiplying by 1.25 adds a 25% markup instead, which
                produces a lower margin. Here the target applies to the costs you include; it is not a
                guarantee of your business’s net profit.
              </p>
              <ExampleQuote />
              <p>
                For recurring work, average visits per month as weekly visits × 52 ÷ 12. An actual calendar
                month can have more or fewer visits. To compare contracts on the same basis, see{' '}
                <GuideLink name="rates">rates per square foot</GuideLink> or put your own costs into the{' '}
                <GuideLink name="calculator" />.
              </p>
            </>
          ),
        },
        {
          id: 'send-quote',
          title: 'Send a quote the buyer can check',
          content: (
            <>
              <p>
                List the premises and tasks, frequency, price and billing period, start date, exclusions, and
                any separately priced work. Say who supplies paper products and liners. Show applicable tax
                separately after checking its treatment; the calculator’s quote excludes tax.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
