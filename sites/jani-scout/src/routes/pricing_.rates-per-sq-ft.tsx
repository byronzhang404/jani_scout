import { createFileRoute } from '@tanstack/react-router';
import { Callout, exampleResult, GuideArticle, GuideLink, Sources, unitUsd, usd } from '~/site/editorial';
import { guideHead } from '~/site/guide-meta';
import { sources } from '~/site/guide-sources';
import { EXAMPLE_QUOTE } from '~/site/quote';

export const Route = createFileRoute('/pricing_/rates-per-sq-ft')({
  head: () => guideHead('rates'),
  component: Rates,
});

function Rates() {
  return (
    <GuideArticle
      name="rates"
      intro="A square-foot rate needs a billing period and a defined scope. Here’s how to calculate it and tell whether two cleaning quotes can actually be compared."
      related={['pricing', 'calculator', 'contracts']}
      sections={[
        {
          id: 'calculate',
          title: 'Divide the period price by cleanable area',
          content: (
            <>
              <p className="formula">Monthly rate per sq ft = monthly quote ÷ cleanable square feet</p>
              <p>
                For an annual total, divide by 12 to get the average monthly total before dividing by area.
                For a per-visit quote, multiply by the average monthly visits first. There are about 4.33
                weeks in an average month, not four.
              </p>
              <p>
                In our <GuideLink name="pricing">worked office quote</GuideLink>, {EXAMPLE_QUOTE.frequency}{' '}
                visits per week average {exampleResult.visitsPerMonth} per month. At{' '}
                {usd(exampleResult.pricePerVisit)} per visit, the monthly quote is{' '}
                {usd(exampleResult.pricePerMonth)}. Divide by {EXAMPLE_QUOTE.area.toLocaleString('en-US')}{' '}
                cleanable square feet to get{' '}
                <strong>{unitUsd(exampleResult.perSqFtPerMonth)} per sq ft per month</strong>. This is a
                hypothetical quote, not a recommended rate.
              </p>
              <p>
                If a buyer asks for a square-foot quote, put the monthly total, cleanable area and visit
                frequency next to the rate. That gives the buyer enough detail to check the calculation.
              </p>
            </>
          ),
        },
        {
          id: 'public-contract',
          title: 'Historical example: Port Arthur City Hall',
          content: (
            <>
              <p>
                The 2021 city council packet for PR 21802 lists a{' '}
                <strong>$102,604.92 first-year contract ceiling</strong> for City Hall and its annex. The
                scope describes about 45,000 square feet across designated areas and daily tasks five weekdays
                per week.
              </p>
              <dl className="mini-totals">
                <div>
                  <dt>Average monthly ceiling</dt>
                  <dd>$8,550.41</dd>
                </div>
                <div>
                  <dt>Monthly ceiling per sq ft</dt>
                  <dd>≈ $0.1900</dd>
                </div>
                <div>
                  <dt>Annual ceiling per sq ft</dt>
                  <dd>≈ $2.28</dd>
                </div>
              </dl>
              <Callout title="This is a contract ceiling, not a market rate">
                <p>
                  It is not evidence of what the city actually paid or what a comparable Texas building costs
                  to clean today. The example illustrates the conversion and why you should retain the
                  original scope next to the number.
                </p>
              </Callout>
              <Sources items={[sources.portArthur]} />
            </>
          ),
        },
        {
          id: 'compare',
          title: 'Compare only like-for-like quotes',
          content: (
            <>
              <ul>
                <li>
                  Use cleanable area, not the entire building footprint, and check whether all rooms share the
                  same frequency.
                </li>
                <li>Match billing periods and expected visits before comparing numbers.</li>
                <li>
                  Check who supplies consumables and whether periodic floor care, windows or specialty work
                  are included.
                </li>
                <li>
                  Compare before-tax figures on the same basis, then verify the tax treatment separately.
                </li>
              </ul>
              <p>
                A rate per square foot is an output, not a substitute for estimating labor. Use your own
                inputs in the <GuideLink name="calculator" />.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
