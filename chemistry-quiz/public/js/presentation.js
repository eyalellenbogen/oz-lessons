import { Atom, BookOpen, Droplets, FlaskConical, Grid2X2, Layers, Microscope, ShieldCheck, Sparkles, Waves } from 'lucide';

/**
 * Optional per-course look: card icon, topic icons and the picture beside the mixed-practice button.
 * Courses without an entry fall back to a book icon and no picture.
 */
const presentations = {
  'earth-science': {
    icon: Droplets,
    topicIcons: { 'water-distribution': Droplets, 'ocean-currents': Waves, 'water-quality': Microscope, 'water-stewardship': ShieldCheck },
  },
  chemistry: {
    icon: FlaskConical,
    topicIcons: { matter: Layers, atoms: Atom, periodic: Grid2X2, changes: Sparkles, equations: FlaskConical },
    image: {
      src: new URL('../images/chemistry-lab.jpg', import.meta.url).href,
      alt: 'A pipette transferring purple solution into a laboratory sample tray',
      label: 'The practice lab',
    },
  },
};

export const courseIcon = (courseId) => presentations[courseId]?.icon ?? BookOpen;
export const topicIcon = (courseId, topicId) => presentations[courseId]?.topicIcons?.[topicId] ?? BookOpen;
export const courseImage = (courseId) => presentations[courseId]?.image;
