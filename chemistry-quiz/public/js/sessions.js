export const SESSIONS_KEY = 'matterquest.sessions.v1';
const MAX_SESSIONS = 6;

/** Used when storage is blocked or full, so a quiz still works until the page is reloaded. */
const memory = new Map();

export function newSessionId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function readAll(storage) {
  try {
    const parsed = JSON.parse(storage.getItem(SESSIONS_KEY));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function getSession(storage, id) {
  return memory.get(id) ?? readAll(storage)[id] ?? null;
}

/** Saves the session and keeps only the most recent few so storage stays small. */
export function putSession(storage, session) {
  session.updatedAt = Date.now();
  memory.set(session.id, session);
  const all = readAll(storage);
  all[session.id] = session;
  const newest = Object.values(all)
    .sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))
    .slice(0, MAX_SESSIONS);
  try {
    storage.setItem(SESSIONS_KEY, JSON.stringify(Object.fromEntries(newest.map((s) => [s.id, s]))));
  } catch {
    /* private mode or full: the in-memory copy still works for this page load */
  }
}

/** Index of the first unanswered question, or -1 when every question has an answer. */
export function firstUnanswered(session) {
  return session.questions.findIndex((_, i) => !session.answers[i]);
}
