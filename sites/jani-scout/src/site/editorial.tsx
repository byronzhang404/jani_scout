import type { ReactNode } from 'react';
import { type GuideKey, getArticleCredit, guides } from './guide-meta';
import { calculateQuote, EXAMPLE_QUOTE } from './quote';

interface GuideSection {
  id: string;
  title: string;
  content: ReactNode;
}

export const usd = (amount: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

export const unitUsd = (amount: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 4 }).format(
    amount,
  );

export const exampleResult = calculateQuote(EXAMPLE_QUOTE)!;

export function GuideLink({ name, children }: { name: GuideKey; children?: ReactNode }) {
  return <a href={guides[name].path}>{children ?? guides[name].label}</a>;
}

const articleDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export function ArticleCredit({ name }: { name: GuideKey }) {
  const credit = getArticleCredit(name);
  if (!credit) return null;
  const { author, datePublished, dateReviewed } = credit;
  return (
    <p className="verification-note">
      By <GuideLink name="about">{author.name}</GuideLink> · Published{' '}
      <time dateTime={datePublished}>{articleDate.format(new Date(datePublished))}</time> · Sources reviewed{' '}
      <time dateTime={dateReviewed}>{articleDate.format(new Date(dateReviewed))}</time>
    </p>
  );
}

export function GuideArticle({
  name,
  intro,
  sections,
  related,
  action,
}: {
  name: Exclude<GuideKey, 'home'>;
  intro: string;
  sections: readonly GuideSection[];
  related: readonly GuideKey[];
  action?: ReactNode;
}) {
  return (
    <article className="guide-article">
      <header className="guide-intro">
        <nav className="crumbs" aria-label="Breadcrumb">
          <GuideLink name="home">Home</GuideLink>
          <span aria-hidden="true">/</span>
          {name === 'rates' ? (
            <>
              <GuideLink name="pricing">Pricing</GuideLink>
              <span aria-hidden="true">/</span>
            </>
          ) : null}
          <span aria-current="page">{guides[name].label}</span>
        </nav>
        <h1>{guides[name].title}</h1>
        <p className="guide-deck">{intro}</p>
        {action}
      </header>
      <div className="article-grid">
        <nav className="guide-contents" aria-label="On this page">
          <p>On this page</p>
          <ul>
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="article-body">
          {sections.map(({ id, title, content }) => (
            <section className="guide-section" id={id} key={id}>
              <h2>{title}</h2>
              {content}
            </section>
          ))}
          <ArticleCredit name={name} />
          <nav className="article-next" aria-label="Related guides">
            <p>Keep going</p>
            {related.map((link) => (
              <GuideLink name={link} key={link} />
            ))}
          </nav>
        </div>
      </div>
    </article>
  );
}

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="field-note">
      <h3>{title}</h3>
      {children}
    </aside>
  );
}

export function Sources({ items }: { items: readonly { url: string; label: string }[] }) {
  return (
    <div className="source-list">
      <p>Source links</p>
      <ul>
        {items.map(({ url, label }) => (
          <li key={url}>
            <a href={url}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExampleQuote() {
  return (
    <Callout title="Worked example: an 8,000 sq ft office">
      <p>
        Illustrative inputs, not market rates: {EXAMPLE_QUOTE.hours} labor hours per visit at{' '}
        {usd(EXAMPLE_QUOTE.wage)}/hr, {EXAMPLE_QUOTE.burden}% labor burden, {usd(EXAMPLE_QUOTE.supplies)} in
        supplies and {usd(EXAMPLE_QUOTE.overhead)} in overhead per visit. Clean {EXAMPLE_QUOTE.frequency}{' '}
        times a week and target a {EXAMPLE_QUOTE.margin}% gross margin on the costs included here.
      </p>
      <dl className="mini-totals">
        <div>
          <dt>Loaded labor per visit</dt>
          <dd>{usd(exampleResult.laborPerVisit)}</dd>
        </div>
        <div>
          <dt>Total cost per visit</dt>
          <dd>{usd(exampleResult.costPerVisit)}</dd>
        </div>
        <div>
          <dt>Quote per visit</dt>
          <dd>{usd(exampleResult.pricePerVisit)}</dd>
        </div>
        <div>
          <dt>Average monthly quote</dt>
          <dd>{usd(exampleResult.pricePerMonth)}</dd>
        </div>
      </dl>
    </Callout>
  );
}
