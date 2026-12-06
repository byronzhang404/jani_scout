import assert from 'node:assert/strict';
import { test } from 'node:test';

const origin = process.env.TEST_ORIGIN ?? 'http://localhost:5030';
const paths = ['/', '/contracts', '/pricing', '/pricing/rates-per-sq-ft', '/texas', '/calculator', '/about'];

test('public pages render without redirects, with unique titles and canonical URLs', async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const path of paths) {
    const res = await fetch(new URL(path, origin), { redirect: 'manual' });
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, path);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), `Unique title for ${path}`);
    assert.ok(description && !descriptions.has(description), `Unique description for ${path}`);
    assert.equal(new URL(canonical).pathname, path);
    titles.add(title);
    descriptions.add(description);
  }
});

test('article guides show their organizational author and dates in both HTML and JSON-LD', async () => {
  for (const path of ['/', '/contracts', '/pricing', '/pricing/rates-per-sq-ft', '/texas']) {
    const html = await (await fetch(new URL(path, origin))).text();
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(
      ([, json]) => JSON.parse(json),
    );
    const article = schema.find((item) => item['@type'] === 'Article');
    assert.equal(article?.author?.['@type'], 'Organization', path);
    assert.equal(article.author.name, article.publisher.name, path);
    assert.equal(new URL(article.author.url).pathname, '/about', path);
    assert.equal(article.datePublished, '2026-12-06', path);
    assert.ok(article.dateModified >= article.datePublished, path);
    const byline = html.replaceAll('<!-- -->', '');
    assert.match(byline, /By <a href="\/about">[^<]+<\/a>/, path);
    assert.match(byline, /Published\s+<time datetime="2026-12-06">December 6, 2026<\/time>/i, path);
    assert.match(byline, /Sources reviewed\s+<time datetime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i, path);
  }
});

test('the sitemap includes each public guide exactly once, with a last-modified date', async () => {
  const res = await fetch(new URL('/sitemap.xml', origin));
  assert.equal(res.status, 200);
  const entries = [...(await res.text()).matchAll(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/gs)];
  for (const path of paths) {
    const matching = entries.filter(([, url]) => new URL(url).pathname === path);
    assert.equal(matching.length, 1, path);
    assert.match(matching[0][2], /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/, path);
  }
});
