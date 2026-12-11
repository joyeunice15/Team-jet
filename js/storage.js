// SHARED CORE FILE - identical in all four modules.
// localStorage helpers. All data stays in the browser (frontend-only project).
const KEYS = { users: "ls_users", session: "ls_session", quiz: "ls_quiz_results" };

function read(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

// ---- Accounts and session (used by the User module) ----
export const getUsers = () => read(KEYS.users, []);
export const saveUsers = (users) => write(KEYS.users, users);
export const getSession = () => read(KEYS.session, null);          // { name, email } or null
export const setSession = (user) => write(KEYS.session, { name: user.name, email: user.email });
export const clearSession = () => { try { localStorage.removeItem(KEYS.session); } catch { /* ignore */ } };

// ---- Per-user lists: kind is "enrolled" or "wishlist" ----
export function getUserList(kind) {
  const session = getSession();
  return session ? read(`ls_${kind}`, {})[session.email] || [] : [];
}
export function toggleUserList(kind, courseId) {
  const session = getSession();
  if (!session) return null;                                        // caller should send person to login
  const all = read(`ls_${kind}`, {});
  const list = new Set(all[session.email] || []);
  list.has(courseId) ? list.delete(courseId) : list.add(courseId);
  all[session.email] = [...list];
  write(`ls_${kind}`, all);
  return list.has(courseId);
}

// ---- Quiz results (written by the Quiz module, read by the User profile) ----
export const getQuizResults = () => {
  const session = getSession();
  return session ? read(KEYS.quiz, {})[session.email] || {} : {};
};
export function saveQuizResult(courseId, score, total) {
  const session = getSession();
  if (!session) return false;
  const all = read(KEYS.quiz, {});
  const mine = all[session.email] || {};
  const best = mine[courseId];
  if (!best || score / total >= best.score / best.total) mine[courseId] = { score, total, date: new Date().toISOString() };
  all[session.email] = mine;
  return write(KEYS.quiz, all);
}
