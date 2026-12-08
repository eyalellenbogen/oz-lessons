import { EquationsService } from './equations/equations.service';
import { COURSES } from './content';
import { ContentService } from './content/content.service';
import { QuizService } from './quiz/quiz.service';
import { Course } from './content/types';
import { api } from '../public/js/api';
import { buildPath, parseRoute } from '../public/js/router';
import { firstUnanswered, getSession, putSession } from '../public/js/sessions';
import { PROGRESS_V1_KEY, PROGRESS_V2_KEY, courseTopics, loadProgress, recordResults } from '../public/js/progress';

const equations = new EquationsService();
const CHEMISTRY = 'chemistry';
const TOPICS = COURSES.find((c) => c.meta.id === CHEMISTRY)!.topics;
const questions = TOPICS.flatMap((t) => t.questions);
const content = new ContentService();
const quiz = new QuizService(content, equations);

describe('EquationsService', () => {
  it('counts atoms with parentheses', () => {
    expect(equations.countAtoms('Pb(NO3)2')).toEqual({ Pb: 1, N: 2, O: 6 });
    expect(equations.countAtoms('Ca(OH)2')).toEqual({ Ca: 1, O: 2, H: 2 });
    expect(equations.countAtoms('C2H5OH')).toEqual({ C: 2, H: 6, O: 1 });
  });

  it('rejects malformed formulas', () => {
    for (const formula of ['', 'H2(O', 'H2)O', 'h2o', '2H', 'H2 O', 'H2+', '()', 'H()2', 'H0', 'H02', '(OH)0', 'H9007199254740992', '(H999999999)999999999']) {
      expect(() => equations.countAtoms(formula)).toThrow('Invalid formula');
    }
    expect(equations.countAtoms('Ca((OH)2)2')).toEqual({ Ca: 1, O: 4, H: 4 });
  });

  it('rejects invalid equation sides and coefficients', () => {
    for (const side of [[], Array(6).fill('H2'), [''], ['H2 O'], [null]]) {
      expect(() => equations.analyze(side as string[], ['H2'], [1, 1])).toThrow();
      expect(() => equations.analyze(['H2'], side as string[], [1, 1])).toThrow();
    }
    for (const coefficients of [[], [1], [0, 1], [-1, 1], [1.5, 1], [100, 1], [NaN, 1], [Infinity, 1], ['1', 1], null]) {
      expect(() => equations.analyze(['H2'], ['H2'], coefficients as number[])).toThrow();
    }
    expect(() => equations.analyze(['H()'], ['H'], [1, 1])).toThrow('Invalid formula');
  });

  it('detects balanced and unbalanced equations', () => {
    expect(equations.analyze(['H2', 'O2'], ['H2O'], [2, 1, 2])).toMatchObject({ balanced: true, lowestTerms: true });
    expect(equations.analyze(['H2', 'O2'], ['H2O'], [1, 1, 1]).balanced).toBe(false);
    expect(equations.analyze(['H2', 'O2'], ['H2O'], [4, 2, 4])).toMatchObject({ balanced: true, lowestTerms: false });
  });
});

describe('local quiz domain', () => {
  it('exhausts each topic before repeating questions across quizzes', () => {
    const randomSpy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    try {
      const rotatingQuiz = new QuizService(content, equations);
      for (let cycle = 0; cycle < 2; cycle++) {
        const seen = new Set<string>();
        for (const topic of TOPICS) {
          for (let index = 0; index < topic.questions.length; index++) {
            const [question] = rotatingQuiz.buildQuiz(CHEMISTRY, topic.meta.id, 1);
            expect(seen.has(question.id)).toBe(false);
            seen.add(question.id);
          }
        }
        expect(seen.size).toBe(questions.length);
      }
    } finally {
      randomSpy.mockRestore();
    }
  });

  it('uses remaining fresh questions when a quiz crosses a topic cycle', () => {
    const rotatingQuiz = new QuizService(content, equations);
    const topic = TOPICS[0];
    const first = Array.from({ length: topic.questions.length - 1 }, () => rotatingQuiz.buildQuiz(CHEMISTRY, topic.meta.id, 1)[0]);
    const remaining = topic.questions.find((question) => !first.some((picked) => picked.id === question.id))!;
    const next = rotatingQuiz.buildQuiz(CHEMISTRY, topic.meta.id, 3);
    expect(next.some((question) => question.id === remaining.id)).toBe(true);
    expect(new Set(next.map((question) => question.id)).size).toBe(next.length);
    const following = rotatingQuiz.buildQuiz(CHEMISTRY, topic.meta.id, 1);
    expect(next.filter((question) => question.id !== remaining.id).map((question) => question.id)).not.toContain(following[0].id);
  });

  it('builds unique public questions evenly across selected topics', () => {
    const result = quiz.buildQuiz(CHEMISTRY, 'matter,atoms,matter', 6);
    expect(result).toHaveLength(6);
    expect(new Set(result.map((question) => question.id)).size).toBe(6);
    expect(result.filter((question) => question.topic === 'matter')).toHaveLength(3);
    expect(result.filter((question) => question.topic === 'atoms')).toHaveLength(3);
    for (const question of quiz.buildQuiz(CHEMISTRY, undefined, 60)) {
      expect(question).not.toHaveProperty('answer');
      expect(question).not.toHaveProperty('solution');
      expect(question).not.toHaveProperty('explanation');
    }
    for (const topic of TOPICS) {
      expect(quiz.buildQuiz(CHEMISTRY, topic.meta.id, 60)).toHaveLength(Math.min(60, topic.questions.length));
    }
  });

  it('rejects invalid quiz inputs', () => {
    for (const count of [0, -1, 1.5, 61, NaN, Infinity]) {
      expect(() => quiz.buildQuiz(CHEMISTRY, undefined, count)).toThrow('Question count');
    }
    for (const topics of ['', 'unknown', 'matter,', 'matter,,atoms', 'matter atoms']) {
      expect(() => quiz.buildQuiz(CHEMISTRY, topics)).toThrow();
    }
    expect(() => quiz.check({ courseId: CHEMISTRY, questionId: 'missing', answer: 0 })).toThrow('Unknown question');
    expect(() => content.getLesson(CHEMISTRY, 'missing')).toThrow('Unknown topic');
  });

  it('checks every stored answer including all balancing solutions', () => {
    for (const question of questions) {
      const answer = question.type === 'equation' ? question.solution : question.answer;
      expect(quiz.check({ courseId: CHEMISTRY, questionId: question.id, answer })).toMatchObject({
        correct: true,
        correctAnswer: answer,
        explanation: question.explanation,
      });
      if (question.type === 'equation') {
        expect(quiz.check({ courseId: CHEMISTRY, questionId: question.id, answer: question.solution.map((value) => value * 2) })).toMatchObject({
          correct: false,
          analysis: { balanced: true, lowestTerms: false },
        });
      }
    }
  });

  it('rejects answers of the wrong shape and reports incorrect choices', () => {
    for (const question of questions) {
      const invalidAnswers = question.type === 'choice'
        ? [null, '0', [], -1, 0.5, question.options.length]
        : question.type === 'multi'
          ? [null, 0, ['0'], [-1], [0.5], [question.options.length]]
          : [null, 0, [], ['1'], question.solution.map(() => 0), question.solution.map(() => 100)];
      for (const answer of invalidAnswers) {
        expect(() => quiz.check({ courseId: CHEMISTRY, questionId: question.id, answer })).toThrow('Answer does not match');
      }
      if (question.type === 'choice') {
        expect(quiz.check({ courseId: CHEMISTRY, questionId: question.id, answer: (question.answer + 1) % question.options.length }).correct).toBe(false);
      }
      if (question.type === 'multi') {
        expect(quiz.check({ courseId: CHEMISTRY, questionId: question.id, answer: [] }).correct).toBe(false);
        expect(quiz.check({ courseId: CHEMISTRY, questionId: question.id, answer: [...question.answer].reverse() }).correct).toBe(true);
      }
    }
  });
});

describe('local API facade', () => {
  it('serves lessons, quizzes, checks and analysis without network access', async () => {
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network must not be used'));
    try {
      const topics = await api.topics(CHEMISTRY);
      expect(topics.map((topic) => topic.id)).toEqual(content.allTopicIds(CHEMISTRY));
      const lesson = await api.lesson(CHEMISTRY, topics[0].id);
      expect(lesson).toEqual(content.getLesson(CHEMISTRY, topics[0].id));
      lesson.slides.length = 0;
      expect((await api.lesson(CHEMISTRY, topics[0].id)).slides.length).toBeGreaterThan(0);
      expect(await api.quiz(CHEMISTRY, ['atoms'], 3)).toHaveLength(3);
      expect(await api.quiz(CHEMISTRY, [], 4)).toHaveLength(4);
      for (const question of questions) {
        const answer = question.type === 'equation' ? question.solution : question.answer;
        const result = await api.check(CHEMISTRY, question.id, answer);
        expect(result.correct).toBe(true);
        if (Array.isArray(result.correctAnswer)) result.correctAnswer.length = 0;
        expect((await api.check(CHEMISTRY, question.id, answer)).correctAnswer).toEqual(answer);
      }
      expect(await api.analyze({ reactants: ['H2', 'O2'], products: ['H2O'] }, [2, 1, 2])).toMatchObject({ balanced: true, lowestTerms: true });
      await expect(api.lesson(CHEMISTRY, 'unknown')).rejects.toThrow('Unknown topic');
      await expect(api.quiz(CHEMISTRY, ['unknown'], 3)).rejects.toThrow('Unknown topic');
      await expect(api.quiz(CHEMISTRY, [], 0)).rejects.toThrow('Question count');
      await expect(api.check(CHEMISTRY, 'unknown', 0)).rejects.toThrow('Unknown question');
      await expect(api.analyze({ reactants: ['H0'], products: ['H'] }, [1, 1])).rejects.toThrow('Invalid formula');
      expect(fetchSpy).not.toHaveBeenCalled();
    } finally {
      fetchSpy.mockRestore();
    }
  });
});

describe('quiz content', () => {
  it('has doubled every topic bank to 510 total questions', () => {
    expect(Object.fromEntries(TOPICS.map((topic) => [topic.meta.id, topic.questions.length]))).toEqual({
      matter: 126,
      atoms: 50,
      periodic: 50,
      changes: 162,
      equations: 122,
    });
    expect(questions).toHaveLength(510);
    expect(content.listTopics(CHEMISTRY).reduce((total, topic) => total + topic.questionCount, 0)).toBe(510);
  });

  it('adds distinct questions rather than copies of existing questions', () => {
    const originalCounts: Record<string, number> = { matter: 63, atoms: 25, periodic: 25, changes: 81, equations: 61 };
    for (const topic of TOPICS) {
      const signatures = new Set<string>();
      for (const [index, question] of topic.questions.entries()) {
        const signature = JSON.stringify({
          prompt: question.prompt,
          visual: question.visual,
          options: question.type === 'equation' ? undefined : question.options,
          equation: question.type === 'equation' ? question.equation : undefined,
        });
        if (index >= originalCounts[topic.meta.id]) expect(signatures.has(signature)).toBe(false);
        signatures.add(signature);
        expect(question.explanation.trim()).not.toBe('');
      }
    }
  });

  it('has unique question ids', () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
  });

  it('has a balanced, lowest-terms solution for every equation question', () => {
    for (const q of questions) {
      if (q.type !== 'equation') continue;
      const result = equations.analyze(q.equation.reactants, q.equation.products, q.solution);
      expect({ id: q.id, ...result }).toMatchObject({ id: q.id, balanced: true, lowestTerms: true });
    }
  });

  it('has valid answer indices', () => {
    for (const q of questions) {
      if (q.type === 'choice') expect(q.options[q.answer]).toBeDefined();
      if (q.type === 'multi') q.answer.forEach((i) => expect(q.options[i]).toBeDefined());
    }
  });
});

const fixtureCourse = (id: string, topicId: string): Course => ({
  meta: { id, title: id, eyebrow: '', heading: '', subtitle: '', summary: '', tagline: '', footer: '' },
  topics: [
    {
      meta: { id: topicId, code: '01', title: topicId, summary: '' },
      lesson: { slides: [{ title: 'Slide', points: ['A point'] }] },
      questions: [
        { id: `${topicId}-001`, topic: topicId, type: 'choice', prompt: 'Q?', explanation: 'Because.', options: ['a', 'b'], answer: 0, shuffleOptions: false },
      ],
    },
  ],
});

describe('multiple courses', () => {
  const twoCourses = new ContentService([fixtureCourse('history', 'rome'), fixtureCourse('geography', 'rivers')]);
  const twoCourseQuiz = new QuizService(twoCourses, equations);

  it('lists every course with counts', () => {
    expect(twoCourses.listCourses().map((c) => [c.id, c.topicCount, c.questionCount])).toEqual([['history', 1, 1], ['geography', 1, 1]]);
    expect(content.listCourses().map((c) => c.id)).toEqual(COURSES.map((c) => c.meta.id));
  });

  it('keeps topics, lessons and quizzes inside their course', () => {
    expect(twoCourses.allTopicIds('history')).toEqual(['rome']);
    expect(() => twoCourses.getLesson('history', 'rivers')).toThrow('Unknown topic');
    expect(() => twoCourseQuiz.buildQuiz('history', 'rivers')).toThrow('Unknown topic');
    expect(() => twoCourseQuiz.buildQuiz('missing', undefined)).toThrow('Unknown course');
    expect(twoCourseQuiz.buildQuiz('geography', undefined, 5).map((q) => q.id)).toEqual(['rivers-001']);
  });

  it('rejects checking a question through another course', () => {
    expect(twoCourseQuiz.check({ courseId: 'history', questionId: 'rome-001', answer: 0 }).correct).toBe(true);
    expect(() => twoCourseQuiz.check({ courseId: 'geography', questionId: 'rome-001', answer: 0 })).toThrow('Unknown question');
  });

  it('rejects duplicate course, topic and question ids', () => {
    expect(() => new ContentService([fixtureCourse('a', 'x'), fixtureCourse('a', 'y')])).toThrow('Duplicate course');
    expect(() => new ContentService([fixtureCourse('a', 'x'), fixtureCourse('b', 'x')])).toThrow('Duplicate topic');
    const clash = fixtureCourse('b', 'y');
    clash.topics[0].questions[0].id = 'x-001';
    expect(() => new ContentService([fixtureCourse('a', 'x'), clash])).toThrow('Duplicate question');
  });
});

describe('course progress', () => {
  const memoryStorage = (initial: Record<string, string> = {}) => {
    const data = { ...initial };
    return {
      data,
      getItem: (key: string) => data[key] ?? null,
      setItem: (key: string, value: string) => void (data[key] = value),
    };
  };

  it('copies v1 scores to chemistry once and leaves v1 untouched', () => {
    const v1 = JSON.stringify({ matter: { best: 90, last: 70 }, atoms: { best: 'x', last: 1 } });
    const storage = memoryStorage({ [PROGRESS_V1_KEY]: v1 });
    const progress = loadProgress(storage);
    expect(courseTopics(progress, 'chemistry')).toEqual({ matter: { best: 90, last: 70 } });
    expect(courseTopics(progress, 'history')).toEqual({});
    expect(storage.data[PROGRESS_V1_KEY]).toBe(v1);

    recordResults(storage, 'chemistry', { matter: { right: 1, total: 4 } });
    storage.data[PROGRESS_V1_KEY] = '{}';
    expect(courseTopics(loadProgress(storage), 'chemistry').matter).toEqual({ best: 90, last: 25 });
  });

  it('records results per course and ignores topics with fewer than 3 questions', () => {
    const storage = memoryStorage();
    recordResults(storage, 'history', { rome: { right: 3, total: 3 }, greece: { right: 1, total: 2 } });
    const progress = loadProgress(storage);
    expect(courseTopics(progress, 'history')).toEqual({ rome: { best: 100, last: 100 } });
    expect(courseTopics(progress, 'chemistry')).toEqual({});
  });

  it('never overwrites corrupt or newer v2 data', () => {
    for (const raw of ['not json', JSON.stringify({ version: 3, courses: {} })]) {
      const storage = memoryStorage({ [PROGRESS_V2_KEY]: raw });
      expect(loadProgress(storage).writable).toBe(false);
      recordResults(storage, 'history', { rome: { right: 3, total: 3 } });
      expect(storage.data[PROGRESS_V2_KEY]).toBe(raw);
    }
  });
});

describe('every course', () => {
  it.each(COURSES.map((course) => [course.meta.id, course] as const))('%s has well-formed lessons and questions', (id, course) => {
    expect(course.topics.length).toBeGreaterThan(0);
    for (const topic of course.topics) {
      expect(topic.lesson.slides.length).toBeGreaterThan(0);
      expect(topic.questions.length).toBeGreaterThan(0);
      for (const question of topic.questions) {
        expect(question.topic).toBe(topic.meta.id);
        expect(question.explanation.trim()).not.toBe('');
        if (question.type !== 'equation') {
          expect(new Set(question.options).size).toBe(question.options.length);
        }
        const answer = question.type === 'equation' ? question.solution : question.answer;
        expect(quiz.check({ courseId: id, questionId: question.id, answer })).toMatchObject({ correct: true });
      }
    }
  });
});

describe('routing', () => {
  const routes = [
    { name: 'courses' },
    { name: 'course', courseId: 'earth-science' },
    { name: 'learn', courseId: 'chemistry', topicId: 'atoms', slide: 3, topics: ['atoms'] },
    { name: 'learn', courseId: 'chemistry', topicId: 'atoms', slide: 1, topics: ['matter', 'atoms', 'periodic'] },
    { name: 'quiz', courseId: 'chemistry', sessionId: 'abc-123', position: 12 },
    { name: 'results', courseId: 'chemistry', sessionId: 'abc-123' },
  ];

  it('round-trips every route through its URL', () => {
    for (const route of routes) {
      const [path, search = ''] = buildPath(route).split('?');
      expect(parseRoute(path, search ? `?${search}` : '')).toEqual(route);
    }
  });

  it('treats malformed or unknown paths as not found', () => {
    for (const path of ['/nope', '/courses', '/courses/a b', '/courses/x/learn', '/courses/x/learn/t/0', '/courses/x/learn/t/abc', '/courses/x/quiz/s/0', '/courses/x/quiz/s/results/extra', '/courses/%E0%A4%A']) {
      expect(parseRoute(path)).toEqual({ name: 'notfound' });
    }
  });

  it('ignores a lesson flow that does not contain the current topic, and tolerates trailing slashes and index.html', () => {
    expect(parseRoute('/courses/c/learn/atoms/2', '?topics=matter,periodic')).toMatchObject({ topics: ['atoms'] });
    expect(parseRoute('/courses/c/learn/atoms/2/', '?topics=atoms,bad!')).toMatchObject({ topics: ['atoms'] });
    expect(parseRoute('/index.html')).toEqual({ name: 'courses' });
  });
});

describe('quiz sessions', () => {
  const memoryStorage = () => {
    const data: Record<string, string> = {};
    return { data, getItem: (k: string) => data[k] ?? null, setItem: (k: string, v: string) => void (data[k] = v) };
  };
  const make = (id: string) => ({ id, questions: [{}, {}, {}], answers: [] as unknown[] });

  it('restores a saved session after a reload and finds the first unanswered question', () => {
    const storage = memoryStorage();
    const session = make('keep');
    session.answers[0] = { answer: 1 };
    putSession(storage, session);
    const reloaded = JSON.parse(storage.data['matterquest.sessions.v1']).keep;
    expect(reloaded.answers[0]).toEqual({ answer: 1 });
    expect(firstUnanswered(reloaded)).toBe(1);
    expect(firstUnanswered({ questions: [{}], answers: [{ answer: 0 }] })).toBe(-1);
    expect(getSession(storage, 'missing')).toBeNull();
  });

  it('keeps only the most recent sessions', () => {
    const storage = memoryStorage();
    for (let i = 0; i < 9; i++) putSession(storage, { ...make(`s${i}`), updatedAt: i });
    expect(Object.keys(JSON.parse(storage.data['matterquest.sessions.v1']))).toHaveLength(6);
  });
});
