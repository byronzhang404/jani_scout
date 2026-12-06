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

test('the sitemap includes each public guide exactly once', async () => {
  const res = await fetch(new URL('/sitemap.xml', origin));
  assert.equal(res.status, 200);
  const found = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, url]) => new URL(url).pathname,
  );
  for (const path of paths) assert.equal(found.filter((item) => item === path).length, 1, path);
});
