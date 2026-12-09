import { USERS, getCurrentUser, setCurrentUser } from './users.js';

// rootPath: relative path to the project root from the current page.
// E.g. '' if you're on index.html, '../../' if you're on modules/module-x/index.html
export function renderTopnav({ mountId, rootPath = '', activeHref = '' }) {
  const mount = document.getElementById(mountId);
  if (!mount) return;

  const links = [
    { suffix: 'index.html', label: 'Hub' },
    { suffix: 'modules/module-1-requirements-enhancements/index.html', label: 'Requirements / Enhancements' },
    { suffix: 'modules/module-2-task-workload-management/index.html', label: 'Task/Workload Management' },
    { suffix: 'modules/module-3-pto-board/index.html', label: 'PTO Board' },
    { suffix: 'modules/module-4-cross-team-alignment-crm/index.html', label: 'Cross-team Alignment/CRM' },
  ];

  const user = getCurrentUser();

  mount.innerHTML = `
    <nav class="topnav">
      <div class="topnav__brand">LatAm Product Hub</div>
      <div class="topnav__links">
        ${links
          .map(
            (l) =>
              `<a href="${rootPath}${l.suffix}" class="${l.suffix === activeHref ? 'active' : ''}">${l.label}</a>`
          )
          .join('')}
      </div>
      <div class="topnav__user">
        <span class="badge badge--${user.role}">${user.role}</span>
        <select id="topnav-user-select">
          ${USERS.map(
            (u) => `<option value="${u.id}" ${u.id === user.id ? 'selected' : ''}>${u.name}</option>`
          ).join('')}
        </select>
      </div>
    </nav>
  `;

  const select = document.getElementById('topnav-user-select');
  select.addEventListener('change', (e) => {
    setCurrentUser(e.target.value);
    window.location.reload();
  });
}
