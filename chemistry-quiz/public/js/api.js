import { ContentService } from '../../src/content/content.service';
import { EquationsService } from '../../src/equations/equations.service';
import { QuizService } from '../../src/quiz/quiz.service';

const content = new ContentService();
const equations = new EquationsService();
const quiz = new QuizService(content, equations);

export const api = {
  courses: async () => structuredClone(content.listCourses()),
  topics: async (courseId) => structuredClone(content.listTopics(courseId)),
  lesson: async (courseId, id) => structuredClone(content.getLesson(courseId, id)),
  quiz: async (courseId, topicIds, count) => structuredClone(quiz.buildQuiz(courseId, topicIds.length ? topicIds.join(',') : undefined, count)),
  check: async (courseId, questionId, answer) => structuredClone(quiz.check({ courseId, questionId, answer })),
  analyze: async (equation, coefficients) => equations.analyze(equation.reactants, equation.products, coefficients),
};
