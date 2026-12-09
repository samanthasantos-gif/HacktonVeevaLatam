// Seed users for the Product LATAM team.
// Available roles: 'admin' (full access), 'editor' (create/edit), 'viewer' (read-only).
// This is a local prototype: there is no real authentication, only a simulated session and
// UI-level permissions.

export const USERS = [
  { id: 'u1', name: 'Cintya Juarez', email: 'cintya.juarez@veeva.com', role: 'admin' },
  { id: 'u2', name: 'Franco Conte', email: 'franco.conte@veeva.com', role: 'editor' },
  { id: 'u3', name: 'Samantha Santos', email: 'samantha.santos@veeva.com', role: 'editor' },
  { id: 'u4', name: 'Guest', email: 'guest@veeva.com', role: 'viewer' },
];

const CURRENT_USER_KEY = 'pxa_current_user_id';

export function getCurrentUser() {
  const id = localStorage.getItem(CURRENT_USER_KEY) || USERS[0].id;
  return USERS.find((u) => u.id === id) || USERS[0];
}

export function setCurrentUser(userId) {
  localStorage.setItem(CURRENT_USER_KEY, userId);
}

export function can(action) {
  const role = getCurrentUser().role;
  const permissions = {
    admin: ['view', 'create', 'edit', 'delete'],
    editor: ['view', 'create', 'edit'],
    viewer: ['view'],
  };
  return (permissions[role] || []).includes(action);
}
