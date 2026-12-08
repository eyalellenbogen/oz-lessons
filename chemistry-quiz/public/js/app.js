import { api } from './api.js';
import { formula, h, rich } from './dom.js';
import { renderVisual } from './visuals.js';
import { courseIcon, courseImage, topicIcon } from './presentation.js';
import { courseTopics, loadProgress, recordResults } from './progress.js';
import { buildPath, parseRoute } from './router.js';
import { firstUnanswered, getSession, newSessionId, putSession } from './sessions.js';
import { createElement, GraduationCap, FlaskConical, ArrowUpRight, ArrowLeft, BookOpen, Shuffle, ArrowRight, Trophy, Sun, Moon } from 'lucide';

const app = document.getElementById('app');
const crumb = document.getElementById('crumb');
const tagline = document.querySelector('.header-label');
const DEFAULT_TAGLINE = tagline.textContent;
const COUNT_KEY = 'matterquest.count.v1';
const THEME_KEY = 'matterquest.theme.v1';

const icon = (definition) => createElement(definition, { class: 'ui-icon', 'aria-hidden': 'true', focusable: 'false' });
/** localStorage accessed lazily so blocked storage only fails inside the guarded progress helpers. */
const storage = { getItem: (key) => localStorage.getItem(key), setItem: (key, value) => localStorage.setItem(key, value) };

/** Bumped on every navigation so late async results from a previous screen are ignored. */
let navigation = 0;

// ---------- small helpers ----------

const store = {
  read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private mode: progress just will not persist */
    }
  },
};

const themeToggle = document.getElementById('theme-toggle');

function setTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-checked', String(dark));
  themeToggle.title = `Switch to ${dark ? 'light' : 'dark'} mode`;
  themeToggle.dataset.tooltip = themeToggle.title;
  themeToggle.replaceChildren(icon(dark ? Sun : Moon));
}

setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  store.write(THEME_KEY, theme);
});

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function show(...nodes) {
  app.replaceChildren(...nodes);
  window.scrollTo(0, 0);
}

function setCrumb(text) {
  crumb.textContent = text;
  document.title = text ? `${text} | Study Quest` : 'Study Quest: Study Buddy';
}

// ---------- routing ----------

function go(route, replace = false) {
  history[replace ? 'replaceState' : 'pushState'](null, '', buildPath(route));
  render();
}

function render() {
  const route = parseRoute(location.pathname, location.search);
  switch (route.name) {
    case 'courses':
      return showCourses();
    case 'course':
      return showCourse(route.courseId);
    case 'learn':
      return showLesson(route);
    case 'quiz':
      return showQuiz(route);
    case 'results':
      return showResults(route);
    default:
      return showNotFound();
  }
}

let coursesRequest;
function getCourses() {
  coursesRequest ??= api.courses().catch((error) => {
    coursesRequest = undefined;
    throw error;
  });
  return coursesRequest;
}
const findCourse = async (id) => (await getCourses()).find((course) => course.id === id);

function showNotFound(message = 'That page does not exist.') {
  ++navigation;
  setCrumb('Not found');
  setTagline();
  show(
    h(
      'section',
      { class: 'panel' },
      h('h1', {}, 'Page not found'),
      h('p', {}, message),
      h('button', { type: 'button', class: 'btn primary', onClick: () => go({ name: 'courses' }) }, 'Back to start'),
    ),
  );
}

function setTagline(text) {
  tagline.textContent = text ?? DEFAULT_TAGLINE;
}

function equationText(eq, coefficients) {
  const term = (f, i) => `${coefficients[i] === 1 ? '' : `${coefficients[i]} `}[[${f}]]`;
  const left = eq.reactants.map((f, i) => term(f, i));
  const right = eq.products.map((f, i) => term(f, eq.reactants.length + i));
  return `${left.join(' + ')} → ${right.join(' + ')}`;
}

function showError(message) {
  show(
    h(
      'section',
      { class: 'panel' },
      h('h1', {}, 'Something went wrong'),
      h('p', {}, message),
      h('button', { type: 'button', class: 'btn primary', onClick: () => go({ name: 'courses' }) }, 'Back to start'),
    ),
  );
}

// ---------- course picker ----------

async function showCourses() {
  const mine = ++navigation;
  setCrumb('');
  setTagline();
  show(h('p', { class: 'muted center' }, 'Loading...'));

  let courses;
  let topicsByCourse;
  try {
    courses = await getCourses();
    topicsByCourse = await Promise.all(courses.map((course) => api.topics(course.id)));
  } catch {
    if (mine === navigation) showError('Could not load the courses. Please reload the page.');
    return;
  }
  if (mine !== navigation) return;

  const progress = loadProgress(storage);

  show(
    h(
      'section',
      { class: 'dashboard-heading' },
      h('div', {},
        h('p', { class: 'eyebrow' }, 'Study Quest'),
        h('h1', {}, 'Choose a course'),
        h('p', { class: 'dashboard-subtitle' }, 'Pick what you are studying for.'),
      ),
    ),
    courses.length === 0
      ? h('p', { class: 'muted', role: 'status' }, 'No courses are available yet.')
      : h('div', { class: 'course-grid' }, ...courses.map((course, i) => {
        const saved = courseTopics(progress, course.id);
        const mastered = topicsByCourse[i].filter((topic) => (saved[topic.id]?.best ?? 0) >= 80).length;
        return h('button', { type: 'button', class: 'course-card', onClick: () => go({ name: 'course', courseId: course.id }) },
          h('span', { class: 'course-symbol' }, icon(courseIcon(course.id))),
          h('span', { class: 'eyebrow' }, course.eyebrow),
          h('h2', {}, course.title),
          h('p', {}, course.summary),
          h('span', { class: 'topic-meta' }, h('span', {}, `${course.topicCount} topics`), h('span', {}, `${course.questionCount} questions`)),
          h('span', { class: 'course-progress' }, `${mastered} / ${course.topicCount} topics mastered`),
        );
      })),
  );
}

// ---------- course dashboard ----------

async function showCourse(courseId) {
  const mine = ++navigation;
  setCrumb('');
  setTagline();
  show(h('p', { class: 'muted center' }, 'Loading...'));

  let course;
  let topics;
  try {
    course = await findCourse(courseId);
    topics = course && (await api.topics(course.id));
  } catch {
    if (mine === navigation) showError('Could not load the topics. Please reload the page.');
    return;
  }
  if (mine !== navigation) return;
  if (!course) return showNotFound('That course does not exist.');
  setTagline(course.tagline);

  const progress = courseTopics(loadProgress(storage), course.id);
  let count = store.read(COUNT_KEY, 10);

  const countSelect = h(
    'select',
    {
      id: 'count',
      onChange: (e) => {
        count = Number(e.target.value);
        store.write(COUNT_KEY, count);
      },
    },
    ...[5, 10, 15, 20, 30, 50].map((n) => h('option', { value: n, selected: n === count }, `${n} questions`)),
  );

  const allIds = topics.map((t) => t.id);
  const learnThenQuiz = (ids) => go({ name: 'learn', courseId: course.id, topicId: ids[0], slide: 1, topics: ids });
  const quizOnly = (ids) => startQuiz(course, ids, topics, count);
  const scores = topics.map((topic) => progress[topic.id]?.best).filter((score) => score != null);
  const mastered = scores.filter((score) => score >= 80).length;
  const totalQuestions = topics.reduce((total, topic) => total + topic.questionCount, 0);

  const image = courseImage(course.id);

  show(
    h(
      'section',
      { class: 'dashboard-heading' },
      h('div', {},
        h('button', { type: 'button', class: 'back-link', onClick: () => go({ name: 'courses' }) }, icon(ArrowLeft), 'All courses'),
        h('p', { class: 'eyebrow' }, course.eyebrow),
        h('h1', {}, course.heading),
        h('p', { class: 'dashboard-subtitle' }, course.subtitle),
      ),
      h('label', { class: 'count-pick', for: 'count' }, 'Questions per quiz', countSelect),
    ),
    h(
      'dl', { class: 'study-stats' },
      h('div', {}, h('dt', {}, 'Topics mastered'), h('dd', {}, `${mastered}`, h('span', {}, ` / ${topics.length}`))),
      h('div', {}, h('dt', {}, 'Question bank'), h('dd', {}, String(totalQuestions), h('span', {}, ' questions'))),
      h('div', {}, h('dt', {}, 'Personal best'), h('dd', {}, scores.length ? `${Math.max(...scores)}%` : 'Not yet', icon(Trophy))),
    ),
    h('div', { class: 'dashboard-grid' },
      h('section', { class: 'study-path', 'aria-labelledby': 'path-title' },
        h('div', { class: 'section-heading' }, h('h2', { id: 'path-title' }, 'Your study path'), h('span', { class: 'muted' }, `${topics.length} topics`)),
        h('div', { class: 'topics' }, ...topics.map((topic, index) => {
          const best = progress[topic.id]?.best;
          return h('article', { class: `topic-row topic-${topic.id}` },
            h('div', { class: 'topic-symbol' }, icon(topicIcon(course.id, topic.id))),
            h('div', { class: 'topic-info' },
              h('span', { class: 'topic-code' }, `0${index + 1} / ${topic.code}`),
              h('h3', {}, topic.title),
              h('p', {}, topic.summary),
              h('div', { class: 'topic-meta' }, h('span', {}, `${topic.slideCount} slides`), h('span', {}, `${topic.questionCount} questions`)),
            ),
            h('div', { class: 'topic-progress' },
              h('span', { class: best != null && best >= 80 ? 'progress-score mastered' : 'progress-score' }, best == null ? 'Not started' : `${best}% best`),
              h('progress', { max: 100, value: best ?? 0, 'aria-label': `${topic.title} best score` }),
            ),
            h('div', { class: 'actions' },
              h('button', { type: 'button', class: 'btn lesson-link', onClick: () => learnThenQuiz([topic.id]) }, icon(BookOpen), 'Learn'),
              h('button', { type: 'button', class: 'btn quiz-link', onClick: () => quizOnly([topic.id]), 'aria-label': `Quiz only: ${topic.title}`, title: `Quiz only: ${topic.title}` }, 'Quiz', icon(ArrowUpRight)),
            ),
          );
        })),
      ),
      h('aside', { class: 'practice-lab', 'aria-labelledby': 'practice-title' },
        image && h('div', { class: 'lab-image' },
          h('img', { src: image.src, alt: image.alt, width: 800, height: 600 }),
          h('span', { class: 'image-label' }, icon(FlaskConical), image.label),
        ),
        h('div', { class: 'practice-content' },
          h('p', { class: 'eyebrow' }, `All ${topics.length} topics`),
          h('h2', { id: 'practice-title' }, 'A little bit of everything.'),
          h('div', { class: 'practice-tags' }, h('span', {}, 'Mixed practice'), h('span', {}, `${totalQuestions} questions`)),
          h('button', { type: 'button', class: 'btn primary', onClick: () => quizOnly(allIds) }, icon(Shuffle), 'Start mixed quiz', icon(ArrowRight)),
          h('button', { type: 'button', class: 'btn full-study', onClick: () => learnThenQuiz(allIds) }, icon(BookOpen), 'Full study session'),
        ),
        h('div', { class: 'mastery-summary' },
          icon(Trophy),
          h('div', {}, h('strong', {}, mastered === topics.length ? 'All topics mastered' : `${topics.length - mastered} topics to master`), h('p', {}, 'Mastery milestone: 80% best score')),
        ),
      ),
    ),
    h('footer', { class: 'dashboard-footer' }, h('span', {}, 'Stay curious.'), h('span', {}, course.footer)),
  );
}

// ---------- lessons ----------

const lessonCache = new Map();
function getLesson(courseId, topicId) {
  const key = `${courseId}/${topicId}`;
  if (!lessonCache.has(key)) {
    lessonCache.set(
      key,
      api.lesson(courseId, topicId).catch((error) => {
        lessonCache.delete(key);
        throw error;
      }),
    );
  }
  return lessonCache.get(key);
}

async function showLesson(route) {
  const mine = ++navigation;
  show(h('p', { class: 'muted center' }, 'Loading lesson...'));

  let course;
  let topics;
  let lesson;
  try {
    course = await findCourse(route.courseId);
    topics = course && (await api.topics(course.id));
    lesson = topics && (await getLesson(course.id, route.topicId));
  } catch {
    lesson = undefined;
  }
  if (mine !== navigation) return;
  const flow = route.topics;
  if (!lesson || !flow.every((id) => topics.some((t) => t.id === id))) return showNotFound('That lesson does not exist.');
  if (route.slide > lesson.slides.length) return go({ ...route, slide: lesson.slides.length }, true);

  const topic = topics.find((x) => x.id === route.topicId);
  const slides = lesson.slides;
  const s = route.slide - 1;
  const slide = slides[s];
  const position = flow.indexOf(route.topicId);
  const lastSlide = s === slides.length - 1;
  const lastTopic = position === flow.length - 1;
  const nextLabel = !lastSlide ? 'Next' : lastTopic ? 'Start the quiz' : 'Next topic';
  const to = (topicId, slideNumber) => go({ name: 'learn', courseId: course.id, topicId, slide: slideNumber, topics: flow });
  const startNow = () => startQuiz(course, flow, topics, store.read(COUNT_KEY, 10));

  setCrumb(`${topic.code} ${topic.title}`);
  setTagline(course.tagline);
  show(
    h(
      'section',
      { class: 'lesson' },
      h('div', { class: 'dots', 'aria-hidden': 'true' }, ...slides.map((_, i) => h('span', { class: `dotp${i === s ? ' on' : i < s ? ' done' : ''}` }))),
      h('p', { class: 'eyebrow' }, `Lesson slide ${s + 1} of ${slides.length}`),
      h('h1', { tabindex: '-1', id: 'slide-title' }, slide.title),
      h('ul', { class: 'points' }, ...slide.points.map((p) => h('li', {}, rich(p)))),
      ...[slide.visual, ...(slide.visuals ?? [])].filter(Boolean).map((visual) => h('div', { class: 'visual' }, renderVisual(visual))),
      slide.tip && h('aside', { class: 'tip' }, h('strong', {}, 'Memory trick: '), rich(slide.tip)),
      h(
        'nav',
        { class: 'nav' },
        h(
          'button',
          {
            type: 'button',
            class: 'btn',
            disabled: position === 0 && s === 0,
            onClick: async () => {
              if (s > 0) return to(route.topicId, route.slide - 1);
              try {
                const previous = await getLesson(course.id, flow[position - 1]);
                to(flow[position - 1], previous.slides.length);
              } catch {
                showError('Could not load the lesson.');
              }
            },
          },
          'Back',
        ),
        h('button', { type: 'button', class: 'btn ghost', onClick: startNow }, 'Skip to quiz'),
        h(
          'button',
          {
            type: 'button',
            class: 'btn primary',
            onClick: () => {
              if (!lastSlide) to(route.topicId, route.slide + 1);
              else if (!lastTopic) to(flow[position + 1], 1);
              else startNow();
            },
          },
          nextLabel,
        ),
      ),
    ),
  );
  document.getElementById('slide-title')?.focus({ preventScroll: true });
}

// ---------- quiz ----------

function createSession(course, { topicIds, count, questions, saveProgress: shouldSave, label }) {
  const session = {
    id: newSessionId(),
    courseId: course.id,
    topicIds,
    count,
    label,
    saveProgress: shouldSave,
    saved: false,
    questions,
    // Fixed once so a refresh shows the options in the same order.
    orders: questions.map((q) => (q.type === 'choice' && q.shuffleOptions ? shuffle(q.options.map((_, i) => i)) : null)),
    answers: [],
  };
  putSession(storage, session);
  return session;
}

const openSession = (session) => go({ name: 'quiz', courseId: session.courseId, sessionId: session.id, position: 1 });

async function startQuiz(course, topicIds, topics, count) {
  const mine = ++navigation;
  show(h('p', { class: 'muted center' }, 'Building your quiz...'));

  let questions;
  try {
    questions = await api.quiz(course.id, topicIds.length === topics.length ? [] : topicIds, count);
  } catch {
    if (mine === navigation) showError('Could not load the quiz.');
    return;
  }
  if (mine !== navigation) return;

  openSession(createSession(course, { topicIds, count, questions, saveProgress: true }));
}

/** Returns a controller for the answer inputs of one question. */
function buildInput(q, order) {
  const listeners = [];
  const changed = () => listeners.forEach((fn) => fn());

  if (q.type === 'equation') {
    const { reactants, products } = q.equation;
    const inputs = [];
    const parts = [];
    [...reactants, ...products].forEach((name, i) => {
      if (i === reactants.length) parts.push(h('span', { class: 'bop' }, '→'));
      else if (i > 0) parts.push(h('span', { class: 'bop' }, '+'));
      const input = h('input', {
        type: 'number',
        min: 1,
        max: 99,
        inputmode: 'numeric',
        class: 'coef',
        'aria-label': `Coefficient for ${name}`,
        onInput: changed,
      });
      inputs.push(input);
      parts.push(h('span', { class: 'eqterm' }, input, formula(name)));
    });
    return {
      el: h('div', { class: 'equation-input' }, ...parts),
      onChange: (fn) => listeners.push(fn),
      set(values) {
        inputs.forEach((input, k) => {
          input.value = values[k];
        });
      },
      value() {
        const values = inputs.map((i) => Number.parseInt(i.value, 10));
        return values.every((v) => Number.isInteger(v) && v >= 1 && v <= 99) ? values : null;
      },
      reveal(response) {
        inputs.forEach((i) => {
          i.disabled = true;
          i.classList.add(response.correct ? 'correct' : 'wrong');
        });
      },
    };
  }

  const multi = q.type === 'multi';
  const plain = q.options.map((text, index) => ({ text, index }));
  const entries = (multi || !order ? plain : order.map((i) => plain[i])).map((o) => ({
    ...o,
    input: h('input', { type: multi ? 'checkbox' : 'radio', name: 'answer', value: o.index, onChange: changed }),
  }));
  const labels = entries.map((o) => (o.label = h('label', { class: 'option' }, o.input, h('span', {}, rich(o.text)))));

  return {
    el: h('fieldset', { class: 'options' }, h('legend', { class: 'sr-only' }, multi ? 'Select all that apply' : 'Choose one'), ...labels),
    onChange: (fn) => listeners.push(fn),
    set(answer) {
      const chosen = new Set([].concat(answer));
      entries.forEach((o) => {
        o.input.checked = chosen.has(o.index);
      });
    },
    value() {
      const picked = entries.filter((o) => o.input.checked).map((o) => o.index);
      if (!picked.length) return null;
      return multi ? picked : picked[0];
    },
    reveal(response) {
      const correct = new Set([].concat(response.correctAnswer));
      entries.forEach((o) => {
        o.input.disabled = true;
        const chosen = o.input.checked;
        const right = correct.has(o.index);
        if (right && chosen) o.label.classList.add('correct');
        else if (chosen) o.label.classList.add('wrong');
        else if (right && multi) o.label.classList.add('missed');
      });
    },
  };
}

function correctAnswerText(q, correctAnswer) {
  if (q.type === 'choice') return q.options[correctAnswer];
  if (q.type === 'multi') return correctAnswer.map((i) => q.options[i]).join(', ');
  return equationText(q.equation, correctAnswer);
}

function feedback(q, response) {
  const lines = [];
  if (q.type === 'equation' && !response.correct) {
    const a = response.analysis;
    if (!a.balanced) {
      const off = a.elements.filter((el) => (a.left[el] ?? 0) !== (a.right[el] ?? 0));
      lines.push(h('p', {}, `Atoms that do not match: ${off.map((el) => `${el} (${a.left[el] ?? 0} vs ${a.right[el] ?? 0})`).join(', ')}.`));
    } else {
      lines.push(h('p', {}, 'That is balanced, but use the smallest whole numbers (divide everything by the same number).'));
    }
  }
  if (!response.correct) {
    lines.push(h('p', {}, h('strong', {}, 'Answer: '), rich(correctAnswerText(q, response.correctAnswer))));
  }
  lines.push(h('p', {}, rich(response.explanation)));

  return h(
    'div',
    { class: `feedback ${response.correct ? 'good' : 'bad'}`, role: 'status' },
    h('strong', { class: 'verdict' }, response.correct ? 'Correct!' : 'Not quite.'),
    ...lines,
  );
}

async function loadSession(route, mine) {
  const session = getSession(storage, route.sessionId);
  if (!session || session.courseId !== route.courseId) {
    showNotFound('That quiz was not found on this device. Quizzes are only saved in the browser where you took them.');
    return null;
  }
  let course;
  let topics;
  try {
    course = await findCourse(route.courseId);
    topics = course && (await api.topics(course.id));
  } catch {
    if (mine === navigation) showError('Could not load the quiz.');
    return null;
  }
  if (mine !== navigation) return null;
  if (!course) {
    showNotFound('That course does not exist.');
    return null;
  }
  return { session, course, topics };
}

async function showQuiz(route) {
  const mine = ++navigation;
  const loaded = await loadSession(route, mine);
  if (!loaded) return;
  const { session, course, topics } = loaded;
  const total = session.questions.length;
  const next = firstUnanswered(session);
  const limit = next === -1 ? total : next + 1;
  if (route.position > limit) {
    go(route.position > total && next === -1 ? { name: 'results', courseId: course.id, sessionId: session.id } : { ...route, position: limit }, true);
    return;
  }
  drawQuestion(session, course, route.position - 1, mine);
}

function drawQuestion(session, course, index, mine) {
  const { questions } = session;
  const q = questions[index];
  const saved = session.answers[index];
  const input = buildInput(q, session.orders[index]);
  const slot = h('div', { class: 'feedback-slot' });

  const checkBtn = h('button', { type: 'button', class: 'btn primary', disabled: true }, 'Check');
  const nextBtn = h('button', { type: 'button', class: 'btn primary', hidden: true }, index === questions.length - 1 ? 'See results' : 'Next question');
  input.onChange(() => {
    checkBtn.disabled = input.value() === null;
  });

  checkBtn.addEventListener('click', async () => {
    const answer = input.value();
    if (answer === null) return;
    checkBtn.disabled = true;
    try {
      const response = await api.check(course.id, q.id, answer);
      if (mine !== navigation) return;
      session.answers[index] = { answer, response };
      putSession(storage, session);
      input.reveal(response);
      slot.replaceChildren(feedback(q, response));
      checkBtn.hidden = true;
      nextBtn.hidden = false;
      nextBtn.focus();
      updateScore();
    } catch {
      checkBtn.disabled = false;
      slot.replaceChildren(h('div', { class: 'feedback bad' }, 'Could not check that answer. Try again.'));
    }
  });
  nextBtn.addEventListener('click', () => {
    go(
      index + 1 < questions.length
        ? { name: 'quiz', courseId: course.id, sessionId: session.id, position: index + 2 }
        : { name: 'results', courseId: course.id, sessionId: session.id },
      true,
    );
  });

  const scoreEl = h('span', { class: 'score' });
  const updateScore = () => {
    scoreEl.textContent = `${session.answers.filter((a) => a?.response.correct).length} correct`;
  };
  updateScore();

  setCrumb(session.label ?? 'Quiz');
  setTagline(course.tagline);
  show(
    h(
      'section',
      { class: 'quiz' },
      h('div', { class: 'qhead' }, h('span', {}, `Question ${index + 1} of ${questions.length}`), scoreEl),
      h('progress', { max: questions.length, value: index, 'aria-label': 'Quiz progress' }),
      h('h1', { class: 'prompt', tabindex: '-1', id: 'prompt' }, rich(q.prompt)),
      q.visual && h('div', { class: 'visual' }, renderVisual(q.visual)),
      q.type === 'multi' && h('p', { class: 'hint' }, 'Select all that apply.'),
      input.el,
      slot,
      h('div', { class: 'nav' }, checkBtn, nextBtn),
    ),
  );
  if (saved) {
    input.set(saved.answer);
    input.reveal(saved.response);
    slot.replaceChildren(feedback(q, saved.response));
    checkBtn.hidden = true;
    nextBtn.hidden = false;
  }
  document.getElementById('prompt')?.focus({ preventScroll: true });
}

async function showResults(route) {
  const mine = ++navigation;
  const loaded = await loadSession(route, mine);
  if (!loaded) return;
  const { session, course, topics } = loaded;
  const next = firstUnanswered(session);
  if (next !== -1) return go({ name: 'quiz', courseId: course.id, sessionId: session.id, position: next + 1 }, true);

  const results = session.questions.map((q, i) => ({ q, response: session.answers[i].response }));
  const correct = results.filter((r) => r.response.correct).length;
  const pct = Math.round((correct / results.length) * 100);
  const missed = results.filter((r) => !r.response.correct);

  // Saved once per session, so refreshing the results page never counts twice.
  if (session.saveProgress && !session.saved) {
    saveProgress(course.id, results);
    session.saved = true;
    putSession(storage, session);
  }

  const verdict =
    pct >= 90 ? 'Outstanding!' : pct >= 70 ? 'Nice work!' : pct >= 50 ? 'Getting there.' : 'Keep practicing, you will get it.';

  const byTopic = new Map();
  for (const r of results) {
    const row = byTopic.get(r.q.topic) ?? { right: 0, total: 0 };
    row.total++;
    if (r.response.correct) row.right++;
    byTopic.set(r.q.topic, row);
  }
  const title = (id) => topics.find((t) => t.id === id)?.title ?? id;

  setCrumb('Results');
  setTagline(course.tagline);
  show(
    h(
      'section',
      { class: 'results' },
      h('p', { class: 'eyebrow' }, 'Quiz complete'),
      h('h1', {}, verdict),
      h('div', { class: 'bigscore' }, h('strong', {}, `${correct} / ${results.length}`), h('span', {}, `${pct}%`)),
      byTopic.size > 1 &&
        h(
          'ul',
          { class: 'bytopic' },
          ...[...byTopic].map(([id, row]) => h('li', {}, h('span', {}, title(id)), h('strong', {}, `${row.right} / ${row.total}`))),
        ),
      h(
        'div',
        { class: 'nav' },
        missed.length > 0 &&
          h(
            'button',
            {
              type: 'button',
              class: 'btn primary',
              onClick: () =>
                openSession(createSession(course, { topicIds: session.topicIds, count: session.count, questions: shuffle(missed.map((r) => r.q)), saveProgress: false, label: 'Retry missed' })),
            },
            `Retry the ${missed.length} I missed`,
          ),
        h('button', { type: 'button', class: missed.length ? 'btn' : 'btn primary', onClick: () => startQuiz(course, session.topicIds, topics, session.count) }, 'New quiz'),
        h(
          'button',
          { type: 'button', class: 'btn', onClick: () => go({ name: 'learn', courseId: course.id, topicId: session.topicIds[0], slide: 1, topics: session.topicIds }) },
          'Review the lesson',
        ),
        h('button', { type: 'button', class: 'btn ghost', onClick: () => go({ name: 'course', courseId: course.id }) }, 'Course home'),
      ),
      missed.length > 0 &&
        h(
          'div',
          { class: 'review' },
          h('h2', {}, 'Review what you missed'),
          ...missed.map(({ q, response }) =>
            h(
              'article',
              { class: 'review-item' },
              h('p', { class: 'rprompt' }, rich(q.prompt)),
              h('p', {}, h('strong', {}, 'Answer: '), rich(correctAnswerText(q, response.correctAnswer))),
              h('p', { class: 'muted' }, rich(response.explanation)),
            ),
          ),
        ),
    ),
  );
}

function saveProgress(courseId, results) {
  const stats = {};
  for (const { q, response } of results) {
    const row = (stats[q.topic] ??= { right: 0, total: 0 });
    row.total++;
    if (response.correct) row.right++;
  }
  recordResults(storage, courseId, stats);
}

document.getElementById('home-btn').replaceChildren(icon(GraduationCap), h('span', {}, 'Study Quest'));
document.getElementById('home-btn').addEventListener('click', () => go({ name: 'courses' }));
window.addEventListener('popstate', render);
render();
