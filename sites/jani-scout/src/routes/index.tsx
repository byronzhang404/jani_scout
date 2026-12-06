import { createFileRoute } from '@tanstack/react-router';
import { GuideLink, Sources } from '~/site/editorial';
import { type GuideKey, guideHead, guides } from '~/site/guide-meta';
import { sources } from '~/site/guide-sources';

const topics = [
  ['home', 'Register, get insured, and plan your launch.'],
  ['contracts', 'Find public bids and approach property managers.'],
  ['pricing', 'Estimate labor, supplies, and overhead.'],
  ['rates', 'Compare monthly and annual rates correctly.'],
  ['texas', 'Check state rules and procurement sites.'],
  ['calculator', 'Estimate a quote from your own costs.'],
] as const satisfies ReadonlyArray<readonly [GuideKey, string]>;

export const Route = createFileRoute('/')({ head: () => guideHead('home'), component: Home });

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
          Start with work you can staff reliably. A few small offices with repeat visits can teach you more
          about your costs than a broad menu of specialized services.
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
            <h3>Walk a site before giving it a price</h3>
            <p>
              Record actual cleanable area, visit frequency, access hours and who supplies consumables. Use
              the <GuideLink name="pricing">commercial cleaning pricing guide</GuideLink> to turn those notes
              into a written quote.
            </p>
          </li>
          <li>
            <h3>Choose your first contract channel</h3>
            <p>
              Start with local property managers or a public bid whose scope and staffing you can handle. Use
              the <GuideLink name="contracts">contract checklist</GuideLink> to decide whether an opportunity
              is worth pursuing.
            </p>
          </li>
        </ol>
        <Sources items={[sources.sba, sources.irs, sources.startTexas]} />
      </section>
    </>
  );
}
