# Jani Scout

- **Domain**: https://janiscout.com
- **Target keyword**: `how to start a cleaning business`; informational intent from commercial-cleaning operators, not consumers shopping for a cleaner.
- **Scope**: Six English pages for starting, pricing, and finding work. Texas is the initial local focus. Historical contract evidence is labeled and is not used as a statewide price estimate.
- **Adjacent products**: Small Business Administration startup resources are broad; commercial bid platforms emphasize opportunity feeds. This guide combines sourced Texas-specific guidance with free, local quote arithmetic.
- **Production scope**: Cloudflare serves the public guides, calculator, policies, and downloads as static assets. The Shipwords account, payments, and generation routes are available only in the Node app.

## Local preview

Use Node 24, pnpm 10, and a local PostgreSQL 17 database. Follow the [local setup guide](../../docs/local-development.md) to configure `~/.config/shipwords/jani-scout.env` and run `pnpm setup:worktree` from the repository root. Then run:

```sh
cd sites/jani-scout
pnpm db:migrate
pnpm dev
```

Open the URL printed by Vite. No live integrations are required for the six public pages. The calculator runs entirely in the browser.

Run `pnpm test` for quote math and `pnpm test:routes` against a running site (`TEST_ORIGIN` overrides the URL). Run `pnpm check` for the Node build and site checks.

## Cloudflare deployment

Build and deploy from this directory with a `cf` release that supports deploying a static assets directory.

```sh
pnpm build:cloudflare
cf deploy ./dist/client --dry-run
cf deploy ./dist/client
```

The release build writes public HTML and discovery files to `dist/client`. Cloudflare serves this directory without a Node server or database. Search Console verifies the domain through DNS and uses `/sitemap.xml`. The production build includes GA4 from `site.config.ts`, and the shared document head includes PVUV.
