import { Course } from '../../types';
import { atoms } from './topics/atoms';
import { changes } from './topics/changes';
import { equations } from './topics/equations';
import { matter } from './topics/matter';
import { periodic } from './topics/periodic';

export const chemistry: Course = {
  meta: {
    id: 'chemistry',
    title: 'Chemistry',
    eyebrow: 'Grade 8 / Chemistry',
    heading: 'Your chemistry lab',
    subtitle: 'Small discoveries. Real progress.',
    summary: 'Matter, atoms, the periodic table, physical and chemical changes, and balancing equations.',
    tagline: 'A little science, every day.',
    footer: 'Study Quest / Grade 8 Science',
  },
  /** Order here is the order shown in the app. */
  topics: [matter, atoms, periodic, changes, equations],
};
