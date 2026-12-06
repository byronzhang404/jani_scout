# Jani Scout launch audit

Date 2026-12-06. Target `https://janiscout.com`. Pre-deployment checks used the prerendered Cloudflare payload on a loopback HTTP server. Scope covers the six guides and calculator, three policy pages, discovery files, downloads, and analytics tags.

| Area | Evidence and result |
| --- | --- |
| Visual and UX | Ego Browser rendered all nine pages at 1440, 768, and 390 CSS px with no horizontal overflow. Reviewed desktop and mobile homepage screenshots against the Field Guide design. Used the calculator on the rendered release build. |
| Technical SEO | Inspected generated HTML for one H1, unique guide titles and descriptions, production canonicals, and Open Graph metadata. HTTP tests verified the guide routes and sitemap entries. Checked robots and llms files against the production domain. The Search Console domain property is accessible and DNS verification is present. |
| Performance | The local homepage requested about 444 kB of first-party resources on the uncompressed test server with analytics requests blocked. The Cloudflare asset dry run passed. No Lighthouse scores or field Core Web Vitals were measured. |
| Security and privacy | The public identifier scan passed. The static deployment excludes account, payment, upload, generation, and other API endpoints and requires no runtime secrets or database bindings. Calculator inputs are processed locally. GA4 and PVUV are third-party scripts disclosed in the privacy policy. This was a release-scope check, with no penetration test or full dependency vulnerability audit. |
| Functional | Four quote unit tests, two HTTP tests, typecheck, Node and static builds, and the site launch check passed. Twenty-nine repository tooling tests passed. Lint exited successfully with warnings. The browser showed $1,560 per month for the sample and $1,040 after changing visit frequency. Both resource files matched their build inputs. |

## Findings

- **P0.** No blocking defect found in the checks performed.
- **P1.** No issue identified in the checked release scope.
- **P2.** Measure live performance and accessibility with Lighthouse and field metrics when available. The loopback transfer total excludes third-party tags and production compression.
- **P2.** Check real email delivery and inbox monitoring before relying on the published contact channel. The domain has Cloudflare outbound sending enabled and inbound catch-all routing, but this audit did not send mail.

## Release recommendation

The checks support releasing the static public site. Verify the live custom domain, submit the sitemap, and check analytics collection after deployment. Search indexing and field performance need observations after launch.
