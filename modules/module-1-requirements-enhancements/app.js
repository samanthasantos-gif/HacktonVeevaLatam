import { loadData, saveData, uid } from '../../shared/storage.js';
import { USERS, can } from '../../shared/users.js';
import { STAGES, STORAGE_KEY, seedCards } from './data.js';

const board = document.getElementById('board');
const filterOwner = document.getElementById('filter-owner');
const filterText = document.getElementById('filter-text');
const filterActiveOnly = document.getElementById('filter-active-only');
const addBtn = document.getElementById('add-card-btn');
const modalRoot = document.getElementById('modal-root');

let cards = loadData(STORAGE_KEY, seedCards);

function ownerName(ownerId) {
  return USERS.find((u) => u.id === ownerId)?.name || 'Unassigned';
}

function persist() {
  saveData(STORAGE_KEY, cards);
  render();
}

function applyFilters(list) {
  const text = filterText.value.trim().toLowerCase();
  const owner = filterOwner.value;
  return list.filter((c) => {
    if (owner !== 'all' && c.owner !== owner) return false;
    if (filterActiveOnly.checked && c.status === 'released') return false;
    if (text) {
      const haystack = `${c.title} ${c.customer} ${c.notes}`.toLowerCase();
      if (!haystack.includes(text)) return false;
    }
    return true;
  });
}

function cardTemplate(card) {
  const canEdit = can('edit');
  return `
    <div class="kanban-card" data-id="${card.id}">
      <div class="kanban-card__priority kanban-card__priority--${card.priority}"></div>
      <h4>${card.title}</h4>
      <div class="kanban-card__meta">${card.customer}</div>
      <div class="kanban-card__meta">Owner: ${ownerName(card.owner)}</div>
      ${
        canEdit
          ? `<select class="kanban-card__status" data-id="${card.id}">
              ${STAGES.map(
                (s) => `<option value="${s.id}" ${s.id === card.status ? 'selected' : ''}>${s.label}</option>`
              ).join('')}
            </select>`
          : ''
      }
    </div>
  `;
}

function render() {
  const filtered = applyFilters(cards);

  board.innerHTML = STAGES.map((stage) => {
    const stageCards = filtered.filter((c) => c.status === stage.id);
    return `
      <div class="kanban-column">
        <div class="kanban-column__header">
          <span>${stage.label}</span>
          <span class="kanban-column__count">${stageCards.length}</span>
        </div>
        <div class="kanban-column__body">
          ${stageCards.map(cardTemplate).join('') || '<p class="kanban-empty">No cards</p>'}
        </div>
      </div>
    `;
  }).join('');

  board.querySelectorAll('.kanban-card').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.classList.contains('kanban-card__status')) return;
      openCardModal(el.dataset.id);
    });
  });

  board.querySelectorAll('.kanban-card__status').forEach((select) => {
    select.addEventListener('click', (e) => e.stopPropagation());
    select.addEventListener('change', (e) => {
      const card = cards.find((c) => c.id === e.target.dataset.id);
      card.status = e.target.value;
      card.updatedAt = Date.now();
      persist();
    });
  });

  addBtn.style.display = can('create') ? 'inline-flex' : 'none';
}

function closeModal() {
  modalRoot.innerHTML = '';
}

function openCardModal(cardId) {
  const card = cards.find((c) => c.id === cardId);
  const canEdit = can('edit');
  const canDelete = can('delete');

  modalRoot.innerHTML = `
    <div class="modal-overlay">
      <div class="modal">
        <h2>${canEdit ? '' : '👁 '}${card.title}</h2>
        <div class="field"><label>Customer</label><input id="f-customer" value="${card.customer}" ${canEdit ? '' : 'disabled'} /></div>
        <div class="field"><label>Owner</label>
          <select id="f-owner" ${canEdit ? '' : 'disabled'}>
            ${USERS.map((u) => `<option value="${u.id}" ${u.id === card.owner ? 'selected' : ''}>${u.name}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Priority</label>
          <select id="f-priority" ${canEdit ? '' : 'disabled'}>
            ${['low', 'medium', 'high'].map((p) => `<option value="${p}" ${p === card.priority ? 'selected' : ''}>${p}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Notes</label><textarea id="f-notes" rows="3" ${canEdit ? '' : 'disabled'}>${card.notes}</textarea></div>
        <div class="field">
          <label>Milestones</label>
          ${card.milestones.map((m) => `<div class="milestone">${m.done ? '✅' : '⏳'} ${m.label} — ${m.date}</div>`).join('') || '<div class="kanban-empty">No milestones</div>'}
        </div>
        <div class="modal__actions">
          ${canDelete ? '<button class="btn btn--danger" id="btn-delete">Delete</button>' : ''}
          <button class="btn" id="btn-close">Close</button>
          ${canEdit ? '<button class="btn btn--primary" id="btn-save">Save</button>' : ''}
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-close').addEventListener('click', closeModal);

  if (canEdit) {
    document.getElementById('btn-save').addEventListener('click', () => {
      card.customer = document.getElementById('f-customer').value;
      card.owner = document.getElementById('f-owner').value;
      card.priority = document.getElementById('f-priority').value;
      card.notes = document.getElementById('f-notes').value;
      card.updatedAt = Date.now();
      persist();
      closeModal();
    });
  }

  if (canDelete) {
    document.getElementById('btn-delete').addEventListener('click', () => {
      cards = cards.filter((c) => c.id !== cardId);
      persist();
      closeModal();
    });
  }
}

function openNewCardModal() {
  modalRoot.innerHTML = `
    <div class="modal-overlay">
      <div class="modal">
        <h2>New Request</h2>
        <div class="field"><label>Title</label><input id="n-title" /></div>
        <div class="field"><label>Customer</label><input id="n-customer" /></div>
        <div class="field"><label>Owner</label>
          <select id="n-owner">${USERS.map((u) => `<option value="${u.id}">${u.name}</option>`).join('')}</select>
        </div>
        <div class="field"><label>Priority</label>
          <select id="n-priority">
            <option value="low">low</option>
            <option value="medium" selected>medium</option>
            <option value="high">high</option>
          </select>
        </div>
        <div class="field"><label>Notes</label><textarea id="n-notes" rows="3"></textarea></div>
        <div class="modal__actions">
          <button class="btn" id="btn-cancel">Cancel</button>
          <button class="btn btn--primary" id="btn-create">Create</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-cancel').addEventListener('click', closeModal);
  document.getElementById('btn-create').addEventListener('click', () => {
    const title = document.getElementById('n-title').value.trim();
    if (!title) return;
    const now = Date.now();
    cards.push({
      id: uid('card'),
      title,
      customer: document.getElementById('n-customer').value.trim() || 'Unspecified',
      owner: document.getElementById('n-owner').value,
      status: 'under-investigation',
      priority: document.getElementById('n-priority').value,
      notes: document.getElementById('n-notes').value.trim(),
      milestones: [],
      createdAt: now,
      updatedAt: now,
    });
    persist();
    closeModal();
  });
}

function populateOwnerFilter() {
  filterOwner.innerHTML = `<option value="all">All owners</option>${USERS.map(
    (u) => `<option value="${u.id}">${u.name}</option>`
  ).join('')}`;
}

addBtn.addEventListener('click', openNewCardModal);
filterOwner.addEventListener('change', render);
filterText.addEventListener('input', render);
filterActiveOnly.addEventListener('change', render);

populateOwnerFilter();
render();
