import assert from 'node:assert/strict';
import { test } from 'node:test';

const loadQuote = () => import('../src/site/quote.ts');

test('calculates price from gross margin and averages the calendar year', async () => {
  const { calculateQuote, EXAMPLE_QUOTE } = await loadQuote();
  assert.deepEqual(calculateQuote(EXAMPLE_QUOTE), {
    laborPerVisit: 67.5,
    costPerVisit: 90,
    visitsPerMonth: 13,
    pricePerVisit: 120,
    pricePerMonth: 1560,
    pricePerYear: 18720,
    perSqFtPerMonth: 0.195,
  });
});

test('supports an every-other-week schedule and zero optional costs', async () => {
  const { calculateQuote } = await loadQuote();
  const result = calculateQuote({
    area: 1000,
    hours: 2,
    wage: 20,
    burden: 0,
    supplies: 0,
    overhead: 0,
    margin: 0,
    frequency: 0.5,
  });
  assert.equal(result?.pricePerYear, 1040);
  assert.equal(result?.pricePerVisit, 40);
  assert.equal(result?.pricePerMonth, 86.67);
});

test('rejects blank, nonfinite, zero and out-of-range numeric inputs', async () => {
  const { calculateQuote, EXAMPLE_QUOTE } = await loadQuote();
  for (const overrides of [
    { area: '' },
    { area: 0 },
    { wage: Infinity },
    { supplies: -5 },
    { margin: 100 },
    { margin: -1 },
    { frequency: 0 },
    { hours: '' },
    { wage: 0 },
    { overhead: 'NaN' },
  ]) {
    assert.equal(calculateQuote({ ...EXAMPLE_QUOTE, ...overrides }), null, JSON.stringify(overrides));
  }
});

test('accepts decimal form strings without requiring optional charges', async () => {
  const { calculateQuote, EXAMPLE_QUOTE } = await loadQuote();
  const quote = calculateQuote({ ...EXAMPLE_QUOTE, hours: '2.5', supplies: '', overhead: '' });
  assert.equal(quote?.pricePerVisit, 75);
  assert.equal(quote?.pricePerMonth, 975);
});
