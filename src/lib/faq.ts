// Questions and answers for the FAQ section and its structured data (FAQPage).
// Answers use {placeholders}: prices come from pricing.json, the rest from rules.json.
import type { content } from './content';

type Content = ReturnType<typeof content>;

export function faqItems(c: Content): Array<{ q: string; a: string }> {
  const { pricing, pages, price, fill } = c;
  const t = pricing.trainings.items.map((i) => i.price);
  const prices: Record<string, string> = {
    pConsult: price(pricing.consultations.items[0].price),
    pTrainingFrom: price(Math.min(...t)).replace(/\s*(Kč|CZK)$/, ''), // "1 100–1 300 Kč", currency once
    pTrainingTo: price(Math.max(...t)),
    pGroup: price(pricing.group.price),
  };
  const withPrices = (s: string) => s.replace(/\{(p[A-Z]\w*)\}/g, (_, k: string) => prices[k] ?? `{${k}}`);
  return pages.spoluprace.faq.items.map((i: { q: string; a: string }) => ({ q: i.q, a: fill(withPrices(i.a)) }));
}
