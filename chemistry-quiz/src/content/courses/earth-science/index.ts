import { Course } from '../../types';
import { oceanCurrents } from './topics/ocean-currents';
import { waterDistribution } from './topics/water-distribution';
import { waterQuality } from './topics/water-quality';
import { waterStewardship } from './topics/water-stewardship';

export const earthScience: Course = {
  meta: {
    id: 'earth-science',
    title: 'Earth Science: Hydrosphere',
    eyebrow: 'Grade 8 / Earth Science',
    heading: 'Your hydrosphere study guide',
    subtitle: 'Water on Earth, in the ocean and in your community.',
    summary: 'Water distribution, ocean currents, water quality and potability, treatment, laws and stewardship (ESS.8.2 and ESS.8.3).',
    tagline: 'A little water science, every day.',
    footer: 'Study Quest / Grade 8 Earth Science',
  },
  topics: [waterDistribution, oceanCurrents, waterQuality, waterStewardship],
};
