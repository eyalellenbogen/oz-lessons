import { chemistry } from './courses/chemistry';
import { earthScience } from './courses/earth-science';
import { Course } from './types';

/**
 * To add a course: create `courses/<id>/` with one file per topic (see the chemistry course),
 * export a `Course` from its index.ts and list it here. Course, topic and question ids must be
 * unique across all courses. Order here is the order shown in the picker.
 */
export const COURSES: Course[] = [chemistry, earthScience];
