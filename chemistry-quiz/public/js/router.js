const ID = /^[a-z0-9][a-z0-9-]*$/i;
const NOT_FOUND = { name: 'notfound' };

const isId = (value) => typeof value === 'string' && ID.test(value);
const toPosition = (value) => (/^[1-9]\d{0,3}$/.test(value) ? Number(value) : null);

/**
 * Routes:
 *   /                                         course picker
 *   /courses/:course                          course dashboard
 *   /courses/:course/learn/:topic/:slide      lesson slide (?topics=a,b is the whole study flow)
 *   /courses/:course/quiz/:session/:position  quiz question (1-based)
 *   /courses/:course/quiz/:session/results    quiz results
 */
export function parseRoute(pathname, search = '') {
  let parts;
  try {
    parts = pathname.split('/').filter(Boolean).map(decodeURIComponent);
  } catch {
    return NOT_FOUND;
  }
  if (parts.length === 0 || (parts.length === 1 && parts[0] === 'index.html')) return { name: 'courses' };
  if (parts[0] !== 'courses' || !isId(parts[1])) return NOT_FOUND;
  const courseId = parts[1];
  if (parts.length === 2) return { name: 'course', courseId };

  if (parts[2] === 'learn' && isId(parts[3]) && parts.length <= 5) {
    const slide = parts.length === 5 ? toPosition(parts[4]) : 1;
    if (slide === null) return NOT_FOUND;
    const requested = (new URLSearchParams(search).get('topics') ?? '').split(',').filter(Boolean);
    const topics = requested.length > 0 && requested.every(isId) && requested.includes(parts[3]) ? [...new Set(requested)] : [parts[3]];
    return { name: 'learn', courseId, topicId: parts[3], slide, topics };
  }

  if (parts[2] === 'quiz' && isId(parts[3]) && parts.length === 5) {
    if (parts[4] === 'results') return { name: 'results', courseId, sessionId: parts[3] };
    const position = toPosition(parts[4]);
    if (position !== null) return { name: 'quiz', courseId, sessionId: parts[3], position };
  }
  return NOT_FOUND;
}

export function buildPath(route) {
  const e = encodeURIComponent;
  switch (route.name) {
    case 'courses':
      return '/';
    case 'course':
      return `/courses/${e(route.courseId)}`;
    case 'learn': {
      const base = `/courses/${e(route.courseId)}/learn/${e(route.topicId)}/${route.slide}`;
      return route.topics && route.topics.length > 1 ? `${base}?topics=${route.topics.map(e).join(',')}` : base;
    }
    case 'quiz':
      return `/courses/${e(route.courseId)}/quiz/${e(route.sessionId)}/${route.position}`;
    case 'results':
      return `/courses/${e(route.courseId)}/quiz/${e(route.sessionId)}/results`;
    default:
      return '/';
  }
}
