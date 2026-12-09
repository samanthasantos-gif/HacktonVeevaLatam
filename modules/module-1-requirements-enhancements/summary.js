import { loadData } from '../../shared/storage.js';
import { STAGES, STORAGE_KEY, seedCards } from './data.js';

// Contract consumed by the hub overview (see shared/hub-summary.js).
// Returns { status: 'active' | 'pending', stats: [{label, value}], highlights: [string] }
export function getSummary() {
  const cards = loadData(STORAGE_KEY, seedCards);

  const stats = STAGES.map((stage) => ({
    label: stage.label,
    value: cards.filter((c) => c.status === stage.id).length,
  }));

  const activeCount = cards.filter((c) => c.status !== 'released').length;
  const highlights = [`${activeCount} active requirement${activeCount === 1 ? '' : 's'} in flight`];

  const upcoming = cards
    .flatMap((c) => c.milestones.filter((m) => !m.done).map((m) => ({ ...m, card: c })))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 2);

  upcoming.forEach((m) => {
    highlights.push(`Next: ${m.label} — ${m.card.title} (${m.date})`);
  });

  return { status: 'active', stats, highlights };
}
