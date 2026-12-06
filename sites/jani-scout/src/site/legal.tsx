import type { ReactNode } from 'react';
import { m } from '~/paraglide/messages.js';

// Set this to a monitored inbox before release. The launch check rejects the example address.
export const SUPPORT_EMAIL = 'support@janiscout.com';
const hasContactInbox = !/[@.]example\.com$/i.test(SUPPORT_EMAIL);

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <article className="legal article-body">
      <header className="guide-intro">
        <h1>{title}</h1>
        <p className="muted">{m.common_legal_updated({ date: m.common_legal_policy_date() })}</p>
        <p className="guide-deck">{intro}</p>
      </header>
      {children}
      <p>
        {hasContactInbox ? (
          <>
            {m.common_legal_questions()} <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </>
        ) : (
          m.common_legal_preview_contact()
        )}
      </p>
    </article>
  );
}
