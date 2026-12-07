import { createFileRoute } from '@tanstack/react-router';
import { type FormEvent, useState } from 'react';
import { ArticleCredit, GuideLink, unitUsd, usd } from '~/site/editorial';
import { guideHead } from '~/site/guide-meta';
import { calculateQuote, EXAMPLE_QUOTE, type Quote, type QuoteInput } from '~/site/quote';

export const Route = createFileRoute('/calculator')({
  head: () => guideHead('calculator'),
  component: Calculator,
});

type FieldKey = keyof QuoteInput;
const fields: readonly { key: FieldKey; label: string; unit: string; required: boolean; hint?: string }[] = [
  { key: 'area', label: 'Cleanable area', unit: 'sq ft', required: true },
  {
    key: 'frequency',
    label: 'Visits per week',
    unit: 'visits',
    required: true,
    hint: 'Enter 0.5 for every other week.',
  },
  {
    key: 'hours',
    label: 'Labor hours per visit',
    unit: 'hours',
    required: true,
    hint: 'Add the hours of all cleaners.',
  },
  { key: 'wage', label: 'Base hourly wage', unit: 'USD/hr', required: true },
  { key: 'burden', label: 'Employer labor burden', unit: '%', required: false },
  { key: 'supplies', label: 'Supplies per visit', unit: 'USD', required: false },
  { key: 'overhead', label: 'Overhead per visit', unit: 'USD', required: false },
  {
    key: 'margin',
    label: 'Target gross margin',
    unit: '%',
    required: true,
    hint: 'Enter 0 if you want a cost-only estimate.',
  },
];
const emptyValues: QuoteInput = {
  area: '',
  hours: '',
  wage: '',
  burden: '',
  supplies: '',
  overhead: '',
  margin: '',
  frequency: '',
};

function Calculator() {
  const [values, setValues] = useState<QuoteInput>(emptyValues);
  const [result, setResult] = useState<Quote | null>(null);
  const [error, setError] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const quote = calculateQuote(values);
    setResult(quote);
    setError(
      quote
        ? ''
        : 'Check the amounts. Enter positive values for area, frequency, labor hours and wage, and a margin from 0 to less than 100%.',
    );
  }

  function loadExample() {
    setValues(EXAMPLE_QUOTE);
    setResult(calculateQuote(EXAMPLE_QUOTE));
    setError('');
  }

  function clear() {
    setValues(emptyValues);
    setResult(null);
    setError('');
  }

  return (
    <article className="guide-article">
      <header className="guide-intro">
        <nav className="crumbs" aria-label="Breadcrumb">
          <GuideLink name="home">Home</GuideLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Quote calculator</span>
        </nav>
        <h1>Commercial cleaning quote calculator</h1>
        <p className="guide-deck">
          Use this free calculator to estimate what to charge from your own labor, supplies and margin. Get a
          quote per visit, per month and per square foot without signing up.
        </p>
      </header>
      <div className="estimate-grid">
        <form className="quote-form" onSubmit={submit} onReset={clear}>
          <h2>Job details</h2>
          <p className="small-copy">Fields marked “optional” can be left blank.</p>
          <div className="quote-fields">
            {fields.map(({ key, label, unit, required, hint }) => (
              <div className="quote-field" key={key}>
                <label htmlFor={`quote-${key}`}>
                  {label}
                  {!required ? <span> (optional)</span> : null}
                </label>
                <div className="quote-input">
                  <input
                    id={`quote-${key}`}
                    type="number"
                    inputMode="decimal"
                    step="any"
                    min={key === 'margin' || !required ? 0 : 0.01}
                    max={key === 'margin' ? 99.99 : undefined}
                    required={required}
                    aria-describedby={hint ? `hint-${key} unit-${key}` : `unit-${key}`}
                    value={values[key]}
                    onChange={(event) => {
                      const value = event.currentTarget.value;
                      setValues((current) => ({ ...current, [key]: value }));
                      setResult(null);
                      setError('');
                    }}
                  />
                  <span id={`unit-${key}`}>{unit}</span>
                </div>
                {hint ? <small id={`hint-${key}`}>{hint}</small> : null}
              </div>
            ))}
          </div>
          <div className="field-actions">
            <button className="field-button" type="submit">
              Calculate quote
            </button>
            <button className="field-button secondary" type="button" onClick={loadExample}>
              Load office example
            </button>
            <button className="text-button" type="reset">
              Clear
            </button>
          </div>
          {error ? (
            <p role="alert" className="quote-error">
              {error}
            </p>
          ) : null}
        </form>
        <section
          className="quote-result"
          aria-labelledby="estimate-title"
          aria-live="polite"
          aria-atomic="true"
        >
          <h2 id="estimate-title">Quote estimate</h2>
          {result ? (
            <>
              <p className="result-primary">
                <span>Average monthly quote</span>
                <strong>{usd(result.pricePerMonth)}</strong>
              </p>
              <dl className="mini-totals">
                <div>
                  <dt>Quote per visit</dt>
                  <dd>{usd(result.pricePerVisit)}</dd>
                </div>
                <div>
                  <dt>Quote per year</dt>
                  <dd>{usd(result.pricePerYear)}</dd>
                </div>
                <div>
                  <dt>Per sq ft per month</dt>
                  <dd>{unitUsd(result.perSqFtPerMonth)}</dd>
                </div>
                <div>
                  <dt>Loaded labor per visit</dt>
                  <dd>{usd(result.laborPerVisit)}</dd>
                </div>
                <div>
                  <dt>Total included cost per visit</dt>
                  <dd>{usd(result.costPerVisit)}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p>
              Enter your job details and calculate, or load the worked office example to see how the numbers
              fit together.
            </p>
          )}
          <p className="result-note">
            Estimates exclude sales tax. Monthly visits average a 52-week year. Quote only after checking the
            actual scope and local tax treatment.
          </p>
        </section>
      </div>
      <section className="calculator-help article-body">
        <h2>How the calculator works</h2>
        <p>
          Use it as a cleaning cost calculator with a 0% margin to see the included cost, or enter a target
          margin to price a janitorial bid. It adds employer burden to base wages, then adds supplies and
          overhead per visit. The tool runs in your browser and keeps your inputs there.
        </p>
        <p>
          See the <GuideLink name="pricing">commercial cleaning pricing guide</GuideLink> for the office
          walkthrough or the <GuideLink name="rates">square-foot rates guide</GuideLink> to compare two quote
          formats.
        </p>
        <ArticleCredit name="calculator" />
      </section>
    </article>
  );
}
