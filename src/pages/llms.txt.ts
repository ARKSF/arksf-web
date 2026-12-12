// llms.txt: a short plain-text summary of ARK for AI assistants (https://llmstxt.org).
// Built from the same data files as the pages, so prices and contacts never drift.
import type { APIRoute } from 'astro';
import { content, BASE } from '../lib/content';
import { faqItems } from '../lib/faq';

export const GET: APIRoute = ({ site }) => {
  const c = content('cs');
  const { site: s, pricing, team, price, fill } = c;
  const u = (p: string) => new URL(BASE + p, site).href;
  const lines = [
    `# ${s.name}`,
    '',
    '> Fyzioterapeuti a osobní trenéři v Praze 9 – Hloubětíně. Silový trénink pro lidi v každém věku: při bolesti zad, kloubů a svalů, po zranění nebo operaci i pro návrat k pohybu. Physiotherapists and personal trainers in Prague 9 – Hloubětín (English version available).',
    '',
    `- Adresa: ${s.address.full} (${s.district}); ${s.address.transport}; ${s.address.parking}`,
    `- Telefon: ${s.phone.display}`,
    `- E-mail: ${s.email}`,
    `- Online rezervace: ${s.fyzion.reservations}`,
    `- Instagram: ${s.instagram}`,
    `- Okolí: ${s.areaServed.join(', ')}`,
    '',
    '## Služby a ceny',
    '',
    `### ${pricing.consultations.title}`,
    fill(pricing.consultations.description),
    ...pricing.consultations.items.map((i) => `- ${i.title} (${i.meta}): ${price(i.price)}`),
    '',
    `### ${pricing.trainings.title}`,
    fill(pricing.trainings.description),
    ...pricing.trainings.items.map((i) => `- ${i.title} (${i.meta}): ${price(i.price)} ${pricing.trainings.unit}`),
    '',
    `### ${pricing.group.title}`,
    `- ${fill(pricing.group.description)} ${price(pricing.group.price)} ${pricing.group.unit}`,
    '',
    '## Tým',
    '',
    ...team.map((p) => `- ${p.fullName}: ${p.roleFull}`),
    '',
    '## Časté dotazy',
    '',
    ...faqItems(c).flatMap((i) => [`**${i.q}**`, i.a, '']),
    '## Stránky',
    '',
    `- [Úvod](${u('/')})`,
    `- [Spolupráce a ceník](${u('/spoluprace.html')})`,
    `- [O nás a tým](${u('/o-nas.html')})`,
    `- [Kontakt](${u('/kontakt.html')})`,
    `- [Rezervace](${u('/rezervace.html')})`,
    `- [English version](${u('/en/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
