// Registry of modules shown on the Hub overview. Add your module here once it exposes a
// `summary.js` with a `getSummary()` function (see any existing module for the contract).
const MODULES = [
  {
    name: 'Module 1: Requirements / Enhancements',
    owner: 'Cin',
    href: 'modules/module-1-requirements-enhancements/index.html',
    summaryPath: '../modules/module-1-requirements-enhancements/summary.js',
  },
  {
    name: 'Module 2: Task/Workload Management',
    owner: 'Franco Conte',
    href: 'modules/module-2-task-workload-management/index.html',
    summaryPath: '../modules/module-2-task-workload-management/summary.js',
  },
  {
    name: 'Module 3: PTO Board',
    owner: 'Franco Conte',
    href: 'modules/module-3-pto-board/index.html',
    summaryPath: '../modules/module-3-pto-board/summary.js',
  },
  {
    name: 'Module 4: Cross-team Alignment/CRM',
    owner: 'Samantha Santos',
    href: 'modules/module-4-cross-team-alignment-crm/index.html',
    summaryPath: '../modules/module-4-cross-team-alignment-crm/summary.js',
  },
];

function renderCard(mod, summary) {
  const statusLabel = summary.status === 'active' ? 'Active' : 'Pending';

  const statsHtml = summary.stats.length
    ? `<div class="summary-stats">
        ${summary.stats.map((s) => `<div class="summary-stat"><span>${s.value}</span>${s.label}</div>`).join('')}
      </div>`
    : '';

  const highlightsHtml = summary.highlights.length
    ? `<ul class="summary-highlights">${summary.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`
    : '';

  return `
    <div class="module-card">
      <div class="module-card__header">
        <h3>${mod.name}</h3>
        <span class="badge badge--status-${summary.status}">${statusLabel}</span>
      </div>
      <p class="module-card__owner">Owner: ${mod.owner}</p>
      ${statsHtml}
      ${highlightsHtml}
      <a class="btn btn--primary" href="${mod.href}">Open module</a>
    </div>
  `;
}

export async function renderHubOverview(mountId) {
  const mount = document.getElementById(mountId);
  if (!mount) return;

  const cards = await Promise.all(
    MODULES.map(async (mod) => {
      try {
        const { getSummary } = await import(mod.summaryPath);
        return renderCard(mod, getSummary());
      } catch (err) {
        console.error(`Could not load summary for ${mod.name}`, err);
        return renderCard(mod, { status: 'pending', stats: [], highlights: ['Summary unavailable'] });
      }
    })
  );

  mount.innerHTML = cards.join('');
}
