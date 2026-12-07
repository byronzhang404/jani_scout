import { createFileRoute } from '@tanstack/react-router';
import { Fragment } from 'react';
import { ArticleCredit, ExampleQuote, GuideLink, Sources } from '~/site/editorial';
import { type GuideKey, guideHead, guides } from '~/site/guide-meta';
import { sources } from '~/site/guide-sources';
import { StartupBudget } from '~/site/startup-budget';

const topics = [
  ['home', 'Register, get insured, and plan your launch.'],
  ['contracts', 'Find public bids and approach property managers.'],
  ['pricing', 'Estimate labor, supplies, and overhead.'],
  ['rates', 'Compare monthly and annual rates correctly.'],
  ['texas', 'Check state rules and procurement sites.'],
  ['calculator', 'Estimate a quote from your own costs.'],
] as const satisfies ReadonlyArray<readonly [GuideKey, string]>;

type AnswerPart = string | { text: string; href: string };

const startupFaq: readonly { question: string; answer: readonly AnswerPart[] }[] = [
  {
    question: 'Do I need an LLC to start?',
    answer: [
      'You can operate as a sole proprietor. An LLC is a separate choice with its own filing and ongoing obligations. Check assumed-name rules for the business structure and name you plan to use.',
    ],
  },
  {
    question: 'How much should I set aside to start?',
    answer: [
      'Add your actual filing fees and delivered equipment costs. Then list monthly bills and the costs you will pay before your first invoice clears. Use the ',
      { text: 'Austin example', href: '#startup-budget' },
      ' to see the line items.',
    ],
  },
  {
    question: 'Do I need an EIN?',
    answer: [
      'It depends on your structure and whether you hire employees. Check the ',
      { text: 'IRS eligibility and requirements', href: sources.irs.url },
      '. You can apply directly for free.',
    ],
  },
  {
    question: 'Do Texas cleaners charge sales tax?',
    answer: [
      'Routine commercial cleaning is generally taxable. The ',
      { text: 'Texas guide', href: guides.texas.path },
      ' covers permits, supplies and customer exemptions.',
    ],
  },
  {
    question: 'What should I include in my first proposal?',
    answer: [
      'List the rooms and tasks, the service frequency, who supplies consumables, the price and billing period, exclusions, and how you will handle extra work.',
    ],
  },
  {
    question: 'Where can I look for my first client?',
    answer: [
      'Start with property managers in the area you can serve. Look at public bids when you can meet their walkthrough, staffing and insurance requirements. Use the ',
      { text: 'contracts guide', href: guides.contracts.path },
      ' to compare those options.',
    ],
  },
];

export const Route = createFileRoute('/')({
  head: () =>
    guideHead('home', [
      {
        '@type': 'FAQPage',
        mainEntity: startupFaq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer.map((part) => (typeof part === 'string' ? part : part.text)).join(''),
          },
        })),
      },
    ]),
  component: Home,
});

function Home() {
  return (
    <>
      <div className="field-hero">
        <div className="hero-copy">
          <p className="field-kicker">The commercial cleaning field guide</p>
          <h1>How to start a cleaning business</h1>
          <p className="guide-deck">
            Set up your commercial cleaning business, price your first job, and find contracts. Use the Texas
            guide for state-specific steps.
          </p>
          <div className="field-actions">
            <a className="field-button" href="#startup">
              See the startup checklist
            </a>
            <a className="field-button secondary" href={guides.calculator.path}>
              Try the quote calculator
            </a>
          </div>
        </div>
        <nav className="hero-index" aria-label="Field guide topics">
          <p>Inside the field guide</p>
          <ul>
            {topics.map(([key, text]) => (
              <li key={key}>
                <a href={key === 'home' ? '#startup' : guides[key].path}>
                  <strong>{key === 'home' ? 'Startup checklist' : guides[key].label}</strong>
                  <span>{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <section id="startup" className="startup article-body" aria-labelledby="startup-heading">
        <h2 id="startup-heading">The startup checklist</h2>
        <p>
          Start with work you can staff reliably. Use the checklist from setup through the first few visits,
          then compare the hours and supplies you used with what you quoted.
        </p>
        <p className="field-actions">
          <a
            className="field-button secondary"
            href="/resources/cleaning-business-startup-checklist.txt"
            download
          >
            Download the startup checklist
          </a>
        </p>
        <ol className="startup-steps">
          <li>
            <h3>Pick a service area and a repeatable scope</h3>
            <p>
              Choose a realistic driving radius and name the tasks you include: trash removal, restrooms,
              vacuuming and hard floors, for example. List periodic or specialist work separately so customers
              can see what is not included.
            </p>
          </li>
          <li>
            <h3>Set up the business and check requirements</h3>
            <p>
              Choose a business structure, confirm local and state registration requirements, and get an EIN
              from the IRS if you need one. Set up a way to keep business and personal transactions separate.
              In Texas, start with the{' '}
              <GuideLink name="texas">registration, tax and permits checklist</GuideLink>.
            </p>
          </li>
          <li>
            <h3>Get insurance and build a vendor packet</h3>
            <p>
              Discuss coverage with an insurance agent and ask buyers for their written requirements. Keep
              company details, a W-9, proof of insurance, your service area, and relevant references ready.
              Requirements differ by buyer and project.
            </p>
          </li>
          <li>
            <h3>Buy for your first site and plan for cash flow</h3>
            <p>
              Use the <a href="#startup-budget">Austin startup budget</a> to list one-time purchases,
              recurring bills and supplies needed per visit. Keep enough cash for expenses between the first
              service date and the customer’s payment date.
            </p>
          </li>
          <li>
            <h3>Choose your first contract channel</h3>
            <p>
              Ask local property managers how vendors apply and when they review their contracts. For public
              bids, check walkthroughs, insurance and deadlines with the{' '}
              <GuideLink name="contracts">contract checklist</GuideLink>.
            </p>
          </li>
          <li>
            <h3>Walk a site before giving it a price</h3>
            <p>
              Record actual cleanable area, visit frequency, access hours and who supplies consumables. Use
              the <GuideLink name="pricing">commercial cleaning pricing guide</GuideLink> to turn those notes
              into a written quote.
            </p>
          </li>
          <li>
            <h3>Calculate a price and send a written quote</h3>
            <p>
              Count your own on-site time, materials, travel and overhead. Put dates, frequencies, exclusions
              and payment terms in writing. If the buyer wants a{' '}
              <GuideLink name="rates">rate per square foot</GuideLink>, state the area and billing period.
            </p>
          </li>
          <li>
            <h3>Set up the first visit</h3>
            <p>
              Confirm keys or access codes, cleaning hours, who supplies restroom stock and whom to call if
              you find damage or cannot enter. Share the agreed task schedule with everyone doing the work.
            </p>
          </li>
          <li>
            <h3>Check actual costs after the first visits</h3>
            <p>
              Log time and supplies by visit, confirm when the invoice is due, and compare actual costs with
              the quote. Record any scope changes and agree on added work with the customer before doing it.
            </p>
          </li>
        </ol>
        <Sources items={[sources.sba, sources.irs, sources.startTexas]} />
      </section>
      <StartupBudget />
      <section id="first-quote" className="startup article-body" aria-labelledby="first-quote-heading">
        <h2 id="first-quote-heading">Price your first office cleaning job</h2>
        <ExampleQuote />
        <p>
          Texas Workforce Commission’s 2025 hourly median for janitors and cleaners in the Austin metro was{' '}
          <a href={sources.wages.url}>$17.75</a>. Use your actual hourly labor cost when quoting. Open the{' '}
          <GuideLink name="calculator">free commercial cleaning quote calculator</GuideLink> and select “Load
          office example” to recreate the quote and try your own numbers.
        </p>
      </section>
      <section id="startup-faq" className="startup article-body" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Common startup questions</h2>
        {startupFaq.map(({ question, answer }) => (
          <Fragment key={question}>
            <h3>{question}</h3>
            <p>
              {answer.map((part) =>
                typeof part === 'string' ? (
                  part
                ) : (
                  <a key={part.href} href={part.href}>
                    {part.text}
                  </a>
                ),
              )}
            </p>
          </Fragment>
        ))}
        <ArticleCredit name="home" />
      </section>
    </>
  );
}
