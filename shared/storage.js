// Generic local persistence helper for the prototype (no real backend yet).
// Each module should use its own key prefix to avoid colliding with other modules.

export function loadData(key, seedFn) {
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      // corrupted data, re-seed below
    }
  }
  const seeded = seedFn ? seedFn() : [];
  localStorage.setItem(key, JSON.stringify(seeded));
  return seeded;
}

export function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
