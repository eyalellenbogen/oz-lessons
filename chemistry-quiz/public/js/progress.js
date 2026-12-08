export const PROGRESS_V1_KEY = 'matterquest.progress.v1';
export const PROGRESS_V2_KEY = 'matterquest.progress.v2';
/** Progress saved before courses existed belonged to chemistry. */
const LEGACY_COURSE = 'chemistry';

const isScore = (n) => Number.isFinite(n) && n >= 0 && n <= 100;

function readJson(storage, key) {
  try {
    const raw = storage.getItem(key);
    return raw === null ? { found: false } : { found: true, value: JSON.parse(raw) };
  } catch {
    return { found: true, corrupt: true };
  }
}

function migrateV1(v1) {
  const topics = {};
  if (v1 && typeof v1 === 'object') {
    for (const [id, entry] of Object.entries(v1)) {
      if (isScore(entry?.best) && isScore(entry?.last)) topics[id] = { best: entry.best, last: entry.last };
    }
  }
  return { version: 2, courses: { [LEGACY_COURSE]: { topics } } };
}

/**
 * Loads progress as `{ version: 2, courses: { [courseId]: { topics: { [topicId]: { best, last } } } } }`.
 * V1 scores are copied once and v1 is left untouched. A corrupt or newer v2 value is never overwritten:
 * it is reported as not writable and treated as empty.
 */
export function loadProgress(storage) {
  const empty = { version: 2, courses: {} };
  const v2 = readJson(storage, PROGRESS_V2_KEY);
  if (v2.found) {
    const ok = !v2.corrupt && v2.value?.version === 2 && v2.value.courses && typeof v2.value.courses === 'object';
    return ok ? { data: v2.value, writable: true } : { data: empty, writable: false };
  }
  const v1 = readJson(storage, PROGRESS_V1_KEY);
  if (!v1.found || v1.corrupt) return { data: empty, writable: true };
  const data = migrateV1(v1.value);
  persist(storage, data);
  return { data, writable: true };
}

function persist(storage, data) {
  try {
    storage.setItem(PROGRESS_V2_KEY, JSON.stringify(data));
  } catch {
    /* private mode: progress just will not persist */
  }
}

export function courseTopics(progress, courseId) {
  return progress.data.courses[courseId]?.topics ?? {};
}

/** Merges quiz stats ({ topicId: { right, total } }) into a course. Topics with fewer than 3 questions are ignored. */
export function recordResults(storage, courseId, stats) {
  const progress = loadProgress(storage);
  if (!progress.writable) return;
  const course = (progress.data.courses[courseId] ??= { topics: {} });
  for (const [id, { right, total }] of Object.entries(stats)) {
    if (total < 3) continue;
    const pct = Math.round((right / total) * 100);
    course.topics[id] = { best: Math.max(course.topics[id]?.best ?? 0, pct), last: pct };
  }
  persist(storage, progress.data);
}
