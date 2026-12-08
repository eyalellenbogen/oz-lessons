import { COURSES } from './index';
import { Course, CourseId, CourseMeta, Lesson, Question, Topic, TopicId, TopicMeta } from './types';

export interface TopicSummary extends TopicMeta {
  slideCount: number;
  questionCount: number;
}

export interface CourseSummary extends CourseMeta {
  topicCount: number;
  questionCount: number;
}

export class ContentService {
  private readonly questionsById = new Map<string, { courseId: CourseId; question: Question }>();

  constructor(private readonly courses: Course[] = COURSES) {
    const courseIds = new Set<string>();
    const topicIds = new Set<string>();
    for (const course of courses) {
      if (courseIds.has(course.meta.id)) throw new Error(`Duplicate course id: ${course.meta.id}`);
      courseIds.add(course.meta.id);
      for (const topic of course.topics) {
        if (topicIds.has(topic.meta.id)) throw new Error(`Duplicate topic id: ${topic.meta.id}`);
        topicIds.add(topic.meta.id);
        for (const question of topic.questions) {
          if (this.questionsById.has(question.id)) throw new Error(`Duplicate question id: ${question.id}`);
          this.questionsById.set(question.id, { courseId: course.meta.id, question });
        }
      }
    }
  }

  listCourses(): CourseSummary[] {
    return this.courses.map((course) => ({
      ...course.meta,
      topicCount: course.topics.length,
      questionCount: course.topics.reduce((total, topic) => total + topic.questions.length, 0),
    }));
  }

  hasCourse(id: string): boolean {
    return this.courses.some((c) => c.meta.id === id);
  }

  private topicsOf(courseId: string): Topic[] {
    const course = this.courses.find((c) => c.meta.id === courseId);
    if (!course) throw new Error(`Unknown course: ${courseId}`);
    return course.topics;
  }

  listTopics(courseId: CourseId): TopicSummary[] {
    return this.topicsOf(courseId).map((t) => ({
      ...t.meta,
      slideCount: t.lesson.slides.length,
      questionCount: t.questions.length,
    }));
  }

  hasTopic(courseId: CourseId, id: string): boolean {
    return this.topicsOf(courseId).some((t) => t.meta.id === id);
  }

  getLesson(courseId: CourseId, id: string): Lesson {
    const topic = this.topicsOf(courseId).find((t) => t.meta.id === id);
    if (!topic) throw new Error(`Unknown topic: ${id}`);
    return topic.lesson;
  }

  getQuestionsFor(courseId: CourseId, ids: TopicId[]): Question[][] {
    const topics = this.topicsOf(courseId);
    return ids.map((id) => topics.find((t) => t.meta.id === id)!.questions);
  }

  allTopicIds(courseId: CourseId): TopicId[] {
    return this.topicsOf(courseId).map((t) => t.meta.id);
  }

  /** Returns the question only if it belongs to the given course. */
  getQuestion(courseId: CourseId, id: string): Question | undefined {
    const entry = this.questionsById.get(id);
    return entry?.courseId === courseId ? entry.question : undefined;
  }
}
