import { analyticsScripts } from '@shipwords/core/analytics';
import { createRootRoute, HeadContent, Outlet, Scripts, useLocation } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { getPublicConfig } from '~/lib/public-config';
import { AccountDialog } from '~/site/account';
import { GuideLink } from '~/site/editorial';
import { guides } from '~/site/guide-meta';
import { PricingDialog } from '~/site/pricing';
import { SignInDialog } from '~/site/sign-in';
import appCss from '~/site/styles.css?url';
import site from '../../site.config';

const legacyPath = (pathname: string) => /^\/(?:account|login|billing\/return)\/?$/.test(pathname);

export const Route = createRootRoute({
  loader: ({ location }) =>
    legacyPath(location.pathname) ? getPublicConfig() : { recaptchaSiteKey: null, googleClientId: null },
  head: () => ({
    meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    scripts: import.meta.env.DEV ? [] : analyticsScripts(site),
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    ],
  }),
  shellComponent: Document,
  component: Layout,
  notFoundComponent: NotFound,
});

function NotFound() {
  return (
    <section className="guide-intro">
      <title>Page not found | {site.name}</title>
      <meta name="robots" content="noindex" />
      <h1>Page not found</h1>
      <p>
        Start with <GuideLink name="home">the field guide</GuideLink> or open the{' '}
        <GuideLink name="calculator" />.
      </p>
    </section>
  );
}

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script defer src="https://www.pvuv.ai/f.js" data-site="GqH4FfKy" data-api="https://in.pvuv.ai" />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const navigation = [
  [guides.home.path, guides.home.label],
  [guides.contracts.path, 'Contracts'],
  [guides.pricing.path, 'Pricing'],
  [guides.rates.path, 'Rates'],
  [guides.texas.path, 'Texas'],
  [guides.calculator.path, 'Calculator'],
] as const;

function Layout() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const current = pathname.replace(/\/$/, '') || '/';
  return (
    <div className="page guide-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <a href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            JS
          </span>
          {site.name}
        </a>
        <nav aria-label="Main navigation">
          {navigation.map(([path, label]) => (
            <a href={path} aria-current={current === path ? 'page' : undefined} key={path}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main id="main-content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div>
          <strong>{site.name}</strong>
          <p>A field guide for commercial cleaning operators.</p>
        </div>
        <nav aria-label="Footer navigation">
          <GuideLink name="rates" />
          <GuideLink name="about" />
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/dmca">DMCA</a>
        </nav>
      </footer>
      {legacyPath(pathname) ? (
        <>
          <SignInDialog />
          <PricingDialog />
          <AccountDialog />
        </>
      ) : null}
    </div>
  );
}
