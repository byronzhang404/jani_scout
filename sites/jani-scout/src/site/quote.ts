type NumberInput = number | string;

export interface QuoteInput {
  area: NumberInput;
  hours: NumberInput;
  wage: NumberInput;
  burden: NumberInput;
  supplies: NumberInput;
  overhead: NumberInput;
  margin: NumberInput;
  frequency: NumberInput;
}

export interface Quote {
  laborPerVisit: number;
  costPerVisit: number;
  visitsPerMonth: number;
  pricePerVisit: number;
  pricePerMonth: number;
  pricePerYear: number;
  perSqFtPerMonth: number;
}

export const EXAMPLE_QUOTE = {
  area: 8000,
  hours: 3,
  wage: 18,
  burden: 25,
  supplies: 10,
  overhead: 12.5,
  margin: 25,
  frequency: 3,
} as const satisfies QuoteInput;

const money = (value: number) => Number(value.toFixed(2));
const numeric = (value: NumberInput) =>
  typeof value === 'string' && !value.trim() ? Number.NaN : Number(value);
const optional = (value: NumberInput) => (typeof value === 'string' && !value.trim() ? 0 : numeric(value));

export function calculateQuote(input: QuoteInput): Quote | null {
  const sqFt = numeric(input.area);
  const laborHours = numeric(input.hours);
  const hourlyWage = numeric(input.wage);
  const targetMargin = numeric(input.margin);
  const visitsPerWeek = numeric(input.frequency);
  const burden = optional(input.burden);
  const supplies = optional(input.supplies);
  const overhead = optional(input.overhead);
  if ([sqFt, laborHours, hourlyWage, visitsPerWeek].some((n) => !Number.isFinite(n) || n <= 0)) return null;
  if ([burden, supplies, overhead, targetMargin].some((n) => !Number.isFinite(n) || n < 0)) return null;
  if (targetMargin >= 100) return null;

  const labor = laborHours * hourlyWage * (1 + burden / 100);
  const cost = labor + supplies + overhead;
  const annualVisits = visitsPerWeek * 52;
  const visitPrice = cost / (1 - targetMargin / 100);
  const yearPrice = visitPrice * annualVisits;
  const monthPrice = yearPrice / 12;
  const unitPrice = monthPrice / sqFt;
  if (![labor, cost, visitPrice, annualVisits, yearPrice, unitPrice].every(Number.isFinite)) return null;

  return {
    laborPerVisit: money(labor),
    costPerVisit: money(cost),
    visitsPerMonth: annualVisits / 12,
    pricePerVisit: money(visitPrice),
    pricePerMonth: money(monthPrice),
    pricePerYear: money(yearPrice),
    perSqFtPerMonth: Number(unitPrice.toPrecision(10)),
  };
}
