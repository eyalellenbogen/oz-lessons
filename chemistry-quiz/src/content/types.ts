/** Course ids are URL-safe slugs; topic and question ids are unique across all courses. */
export type CourseId = string;
export type TopicId = string;

/** Each molecule is a string of atom letters: 'b' = black atom, 'w' = white atom. */
export interface ParticleSpec {
  molecules: { atoms: string; count: number }[];
}

export interface EquationDef {
  reactants: string[];
  products: string[];
}

export type Visual =
  | { type: 'tree' }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'cards'; cards: { title: string; formula?: string; text: string }[] }
  | { type: 'particles'; spec: ParticleSpec }
  | { type: 'gallery'; items: { label: string; spec: ParticleSpec }[] }
  | { type: 'bohr' }
  | { type: 'periodic'; mode: 'category' | 'state' }
  | { type: 'balancer'; equations: EquationDef[] }
  | { type: 'energy' }
  | { type: 'watercycle' }
  | { type: 'watertable' }
  | { type: 'density' }
  | { type: 'oceanzones' }
  | { type: 'coriolis' }
  | { type: 'eutrophication' }
  | { type: 'phscale' }
  | { type: 'treatment' }
  | { type: 'aquifer' }
  | { type: 'conveyor' }
  | { type: 'gases' }
  | { type: 'tempdo' }
  | { type: 'sources' }
  | { type: 'watershare' }
  | { type: 'watershed' }
  | { type: 'carbonsink' }
  | { type: 'sixtests' }
  | { type: 'turbidity' }
  | { type: 'bugs' }
  | { type: 'footprint' }
  | { type: 'laws' }
  | { type: 'stewardship' };

export interface Slide {
  title: string;
  points: string[];
  visual?: Visual;
  /** Shown after `visual`. */
  visuals?: Visual[];
  tip?: string;
}

export interface Lesson {
  slides: Slide[];
}

export interface TopicMeta {
  id: TopicId;
  code: string;
  title: string;
  summary: string;
}

interface BaseQuestion {
  id: string;
  topic: TopicId;
  prompt: string;
  explanation: string;
  visual?: Visual;
}

export interface ChoiceQuestion extends BaseQuestion {
  type: 'choice';
  options: string[];
  answer: number;
  shuffleOptions: boolean;
}

export interface MultiQuestion extends BaseQuestion {
  type: 'multi';
  options: string[];
  answer: number[];
}

export interface EquationQuestion extends BaseQuestion {
  type: 'equation';
  equation: EquationDef;
  solution: number[];
}

export type Question = ChoiceQuestion | MultiQuestion | EquationQuestion;

export type PublicQuestion =
  | Omit<ChoiceQuestion, 'answer' | 'explanation'>
  | Omit<MultiQuestion, 'answer' | 'explanation'>
  | Omit<EquationQuestion, 'solution' | 'explanation'>;

export interface Topic {
  meta: TopicMeta;
  lesson: Lesson;
  questions: Question[];
}

export interface CourseMeta {
  id: CourseId;
  title: string;
  /** Small label above the heading, e.g. "Grade 8 / Chemistry". */
  eyebrow: string;
  /** Main heading of the course dashboard. */
  heading: string;
  subtitle: string;
  summary: string;
  tagline: string;
  footer: string;
}

export interface Course {
  meta: CourseMeta;
  topics: Topic[];
}

export function toPublic(q: Question): PublicQuestion {
  switch (q.type) {
    case 'choice': {
      const { answer, explanation, ...pub } = q;
      return pub;
    }
    case 'multi': {
      const { answer, explanation, ...pub } = q;
      return pub;
    }
    case 'equation': {
      const { solution, explanation, ...pub } = q;
      return pub;
    }
  }
}
