import { pageHead } from '@shipwords/core/seo';
import { createFileRoute } from '@tanstack/react-router';
import { m } from '~/paraglide/messages.js';
import { LegalPage } from '~/site/legal';
import site from '../../site.config';

export const Route = createFileRoute('/dmca')({
  head: () =>
    pageHead(site, {
      title: m.legal_dmca_meta_title({ siteName: site.name }),
      description: m.legal_dmca_meta_description({ siteName: site.name }),
      path: '/dmca',
    }),
  component: DmcaPage,
});

function DmcaPage() {
  return (
    <LegalPage title={m.legal_dmca_title()} intro={m.legal_dmca_intro({ siteName: site.name })}>
      <h2>{m.legal_dmca_notice_heading()}</h2>
      <p>{m.legal_dmca_notice_body()}</p>
      <ul>
        <li>{m.legal_dmca_notice_work()}</li>
        <li>{m.legal_dmca_notice_location()}</li>
        <li>{m.legal_dmca_notice_contact()}</li>
        <li>{m.legal_dmca_notice_belief()}</li>
        <li>{m.legal_dmca_notice_accuracy()}</li>
        <li>{m.legal_dmca_notice_signature()}</li>
      </ul>

      <h2>{m.legal_dmca_review_heading()}</h2>
      <p>{m.legal_dmca_review_body()}</p>

      <h2>{m.legal_dmca_counter_heading()}</h2>
      <p>{m.legal_dmca_counter_body()}</p>
      <ul>
        <li>{m.legal_dmca_counter_location()}</li>
        <li>{m.legal_dmca_counter_belief()}</li>
        <li>{m.legal_dmca_counter_jurisdiction()}</li>
        <li>{m.legal_dmca_counter_signature()}</li>
      </ul>
      <p>{m.legal_dmca_counter_forwarding()}</p>
      <p>{m.legal_dmca_misrepresentation()}</p>
    </LegalPage>
  );
}
