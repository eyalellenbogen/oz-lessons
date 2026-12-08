import { QuestionBuilder } from '../../../builder';
import { Topic } from '../../../types';

const q = new QuestionBuilder('water-quality');

const READINGS_HEADERS = ['Measurement', 'Stream A', 'Stream B'];
const READINGS = [
  ['Temperature', '14 °C', '27 °C'],
  ['Dissolved oxygen', '9 mg/L', '2 mg/L'],
  ['pH', '7.2', '6.9'],
  ['Nitrate', '1 mg/L', '18 mg/L'],
  ['Phosphate', '0.05 mg/L', '1.2 mg/L'],
  ['Turbidity', '4 NTU', '60 NTU'],
  ['Macroinvertebrates', 'Mayflies, stoneflies, caddisflies', 'Only midge larvae and worms'],
];
const READINGS_VISUAL = { type: 'table' as const, headers: READINGS_HEADERS, rows: READINGS };

// ---------- The six measurements ----------

q.multi(
  'Select the SIX measurements used to test water quality.',
  ['Temperature', 'Dissolved oxygen', 'pH', 'Nitrates', 'Phosphates', 'Turbidity', 'Wind speed', 'Air pressure', 'Moon phase'],
  ['Temperature', 'Dissolved oxygen', 'pH', 'Nitrates', 'Phosphates', 'Turbidity'],
  'Temperature, dissolved oxygen, pH, nitrates, phosphates and turbidity are the six tests. Bio-indicators (living things) add biological evidence.',
)
  .classify(
    'Which water quality test is this? {item}',
    ['Temperature', 'Dissolved oxygen', 'pH', 'Nitrates and phosphates', 'Turbidity'],
    [
      ['Measures how acidic or basic the water is', 'pH'],
      ['Measures how much oxygen gas is mixed into the water for fish and other life', 'Dissolved oxygen'],
      ['Measures how cloudy the water is from suspended particles', 'Turbidity'],
      ['Measures nutrients that come from fertilizer, sewage and animal waste', 'Nitrates and phosphates'],
      ['Measures how hot or cold the water is', 'Temperature'],
    ],
  )
  .choice(
    'What are bio-indicators?',
    [
      'Living organisms whose presence or absence shows how healthy the water is',
      'Chemicals that change color',
      'Tools that measure pH',
      'Pipes in a treatment plant',
    ],
    'Living organisms whose presence or absence shows how healthy the water is',
    'Macroinvertebrates such as mayflies and midge larvae are common bio-indicators.',
  )
  .choice(
    'What does "potable" water mean?',
    ['Safe to drink', 'Salty', 'Frozen', 'Muddy'],
    'Safe to drink',
    'Potable water meets standards for drinking. Surface water must be treated before it is potable.',
  )
  .trueFalse(
    'Water that looks clear is always safe to drink.',
    false,
    'Water can look clear and still contain bacteria, chemicals or dissolved pollutants. It has to be tested.',
  );

// ---------- Temperature and dissolved oxygen ----------

q.choice(
  'How does temperature affect the amount of dissolved oxygen in water?',
  [
    'Warmer water holds LESS dissolved oxygen',
    'Warmer water holds MORE dissolved oxygen',
    'Temperature has no effect',
    'Only salt changes oxygen',
  ],
  'Warmer water holds LESS dissolved oxygen',
  'Gases are less soluble in warm water, so oxygen escapes as temperature rises.',
  { shuffle: false },
)
  .choice(
    'Why is a rise in temperature bad for fish and other aquatic life?',
    [
      'Less oxygen dissolves, and organisms also need more oxygen as their metabolism speeds up',
      'Warm water has more oxygen than they can handle',
      'It makes the water more acidic only',
      'It has no effect on living things',
    ],
    'Less oxygen dissolves, and organisms also need more oxygen as their metabolism speeds up',
    'Warm water supplies less oxygen at the same time that organisms need more of it.',
  )
  .multi(
    'Select ALL the things that can raise the temperature of a stream.',
    [
      'Cutting down shade trees along the bank',
      'Runoff from hot pavement',
      'Warm water released from a power plant or factory',
      'A cold spring feeding the stream',
    ],
    [
      'Cutting down shade trees along the bank',
      'Runoff from hot pavement',
      'Warm water released from a power plant or factory',
    ],
    'Heat added to water from human activity is called thermal pollution.',
  )
  .multi(
    'Select ALL the ways parking lots can harm water quality.',
    [
      'Hot pavement warms the runoff, which lowers dissolved oxygen',
      'Water cannot soak in, so more runoff rushes into streams',
      'Runoff carries oil, antifreeze, trash and other pollutants',
      'Runoff carries sediment that increases turbidity',
      'They add oxygen to the water',
    ],
    [
      'Hot pavement warms the runoff, which lowers dissolved oxygen',
      'Water cannot soak in, so more runoff rushes into streams',
      'Runoff carries oil, antifreeze, trash and other pollutants',
      'Runoff carries sediment that increases turbidity',
    ],
    'Parking lots are impervious surfaces. They heat water, speed up runoff and wash pollutants into streams.',
  )
  .multi(
    'Select ALL the ways oxygen gets INTO a body of water.',
    [
      'Diffusion from the air at the surface',
      'Mixing by waves, wind, rapids and waterfalls',
      'Photosynthesis by aquatic plants and algae',
      'Decomposition of dead plants',
    ],
    ['Diffusion from the air at the surface', 'Mixing by waves, wind, rapids and waterfalls', 'Photosynthesis by aquatic plants and algae'],
    'Decomposers use oxygen up rather than add it.',
  )
  .choice(
    'Which place will usually have MORE dissolved oxygen?',
    [
      'A cool, fast, tumbling mountain stream',
      'A warm, still pond in summer',
      'A warm, stagnant ditch',
      'A pond covered with a thick layer of algae at night',
    ],
    'A cool, fast, tumbling mountain stream',
    'Moving, splashing water mixes in air, and cool water holds more gas.',
  )
  .classify(
    'How much dissolved oxygen can the water hold? {item}',
    ['Holds MORE dissolved oxygen', 'Holds LESS dissolved oxygen'],
    [
      ['Cold water', 'Holds MORE dissolved oxygen'],
      ['Warm water', 'Holds LESS dissolved oxygen'],
      ['Fresh water, compared with salt water at the same temperature', 'Holds MORE dissolved oxygen'],
      ['Salt water, compared with fresh water at the same temperature', 'Holds LESS dissolved oxygen'],
      ['A lake in winter', 'Holds MORE dissolved oxygen'],
      ['A lake in summer', 'Holds LESS dissolved oxygen'],
    ],
    true,
  )
  .choice(
    'How does dissolved oxygen usually change between seasons in a lake or stream?',
    [
      'It is higher in winter and lower in summer',
      'It is higher in summer and lower in winter',
      'It stays exactly the same all year',
      'It is highest in the middle of summer',
    ],
    'It is higher in winter and lower in summer',
    'Cold winter water holds more oxygen. Warm summer water holds less and has more decomposition and respiration.',
  )
  .choice(
    'How do salinity and temperature each affect dissolved oxygen?',
    [
      'Higher temperature and higher salinity both lower dissolved oxygen',
      'Higher temperature and higher salinity both raise dissolved oxygen',
      'Higher temperature lowers it, higher salinity raises it',
      'Neither affects it',
    ],
    'Higher temperature and higher salinity both lower dissolved oxygen',
    'Warm water and salty water each hold less dissolved gas.',
  )
  .choice(
    'Most fish need at least about 5 mg/L of dissolved oxygen. A stream tests at 2 mg/L. What is the best conclusion?',
    [
      'The oxygen is too low for most fish, and the stream is stressed',
      'The stream is perfectly healthy for fish',
      'The stream has too much oxygen',
      'Nothing can be concluded about oxygen',
    ],
    'The oxygen is too low for most fish, and the stream is stressed',
    'Below about 5 mg/L most fish are stressed. Near 2 mg/L the water is hypoxic and fish may die.',
  );

// ---------- Nutrients and eutrophication ----------

q.multi(
  'Select ALL the common sources of nitrates and phosphates in water.',
  [
    'Fertilizer from farms, golf courses and lawns',
    'Animal waste',
    'Sewage and leaking septic systems',
    'Detergents (phosphates)',
    'Clean spring water',
  ],
  ['Fertilizer from farms, golf courses and lawns', 'Animal waste', 'Sewage and leaking septic systems', 'Detergents (phosphates)'],
  'Rain washes these materials off the land (runoff) and into streams and lakes.',
)
  .choice(
    'What do excess nitrates and phosphates in a body of water cause?',
    [
      'Rapid algae and plant growth (an algal bloom)',
      'Clearer water',
      'More dissolved oxygen',
      'Lower temperature',
    ],
    'Rapid algae and plant growth (an algal bloom)',
    'Nitrates and phosphates are plant nutrients. They act like fertilizer for algae.',
  )
  .choice(
    'What is eutrophication?',
    [
      'Nutrient pollution that causes algae to bloom, die and use up the oxygen in the water',
      'The freezing of a lake',
      'The evaporation of water',
      'Filtering water through sand',
    ],
    'Nutrient pollution that causes algae to bloom, die and use up the oxygen in the water',
    'Too many nutrients lead to a boom of algae. When it dies, decomposition drains the dissolved oxygen.',
  )
  .choice(
    'Which is the correct order of events in eutrophication?',
    [
      'Excess nutrients, algal bloom, algae die, decomposers use up oxygen, fish die',
      'Algae die, excess nutrients, fish die, algal bloom, decomposers use up oxygen',
      'Fish die, algal bloom, excess nutrients, decomposers use up oxygen, algae die',
      'Decomposers use up oxygen, excess nutrients, algae die, algal bloom, fish die',
    ],
    'Excess nutrients, algal bloom, algae die, decomposers use up oxygen, fish die',
    'Nutrients, then bloom, then die-off, then oxygen is used by bacteria decomposing the algae, then low oxygen kills fish.',
    { shuffle: false },
  )
  .choice(
    'How does eutrophication lead to LOWER dissolved oxygen?',
    [
      'Bacteria that decompose the dead algae use up large amounts of oxygen',
      'Algae release poison gas',
      'Nutrients convert oxygen into nitrogen',
      'The water gets colder',
    ],
    'Bacteria that decompose the dead algae use up large amounts of oxygen',
    'Decomposition requires oxygen. Huge amounts of dead algae mean huge oxygen use.',
  )
  .choice(
    'Why can a thick algal bloom also harm plants on the bottom of a lake?',
    [
      'It blocks sunlight so the plants cannot photosynthesize',
      'It makes the water too cold',
      'It adds too much oxygen',
      'It removes all nitrates',
    ],
    'It blocks sunlight so the plants cannot photosynthesize',
    'The bloom floats at the surface and shades everything below.',
  )
  .choice(
    'A pond near a golf course has a bright green surface and many dead fish after a heavy rain. What is the most likely cause?',
    [
      'Fertilizer runoff caused eutrophication',
      'Too much sunlight in winter',
      'The pond was too cold',
      'Too much dissolved oxygen',
    ],
    'Fertilizer runoff caused eutrophication',
    'Nutrient runoff caused an algal bloom. When the algae died, decomposition used up oxygen and the fish suffocated.',
  )
  .choice(
    'An area of a river or bay with so little oxygen that most life cannot survive is called a...',
    ['Dead zone', 'Watershed', 'Aquifer', 'Estuary'],
    'Dead zone',
    'Eutrophication can create low-oxygen "dead zones".',
  );

// ---------- pH ----------

q.choice(
  'On the pH scale, which values are ACIDIC?',
  ['Below 7', 'Exactly 7', 'Above 7', 'Above 14'],
  'Below 7',
  'The pH scale runs from 0 to 14. Below 7 is acidic.',
  { shuffle: false },
)
  .choice(
    'What pH is NEUTRAL?',
    ['7', '0', '10', '14'],
    '7',
    'Pure water is neutral at pH 7.',
    { shuffle: false },
  )
  .choice(
    'On the pH scale, which values are BASIC (alkaline)?',
    ['Above 7', 'Below 7', 'Exactly 7', 'Below 0'],
    'Above 7',
    'Above 7 is basic.',
    { shuffle: false },
  )
  .classify(
    'Is a pH of {item} acidic, neutral or basic?',
    ['Acidic', 'Neutral', 'Basic'],
    [
      ['2 (lemon juice)', 'Acidic'],
      ['7', 'Neutral'],
      ['9 (baking soda)', 'Basic'],
      ['6.5', 'Acidic', 'It is only slightly acidic, but it is below 7.'],
      ['12', 'Basic'],
      ['4', 'Acidic'],
    ],
    true,
  )
  .choice(
    'Most healthy streams have a pH in what range?',
    ['About 6.5 to 8.5', 'About 0 to 2', 'About 11 to 14', 'Exactly 7 only'],
    'About 6.5 to 8.5',
    'Most aquatic life is adapted to water that is close to neutral.',
  )
  .choice(
    'How does carbon dioxide affect the pH of water?',
    [
      '[[CO2]] dissolves to form carbonic acid, which lowers the pH',
      '[[CO2]] dissolves and raises the pH',
      '[[CO2]] does not dissolve in water',
      '[[CO2]] turns water into a base',
    ],
    '[[CO2]] dissolves to form carbonic acid, which lowers the pH',
    'More dissolved [[CO2]] means more acid, so the pH goes down.',
  )
  .choice(
    'Aquatic plants photosynthesize during the day. What happens to the pH of the water?',
    [
      'It tends to rise, because the plants remove [[CO2]]',
      'It tends to fall, because the plants add [[CO2]]',
      'It does not change',
      'It becomes exactly 7',
    ],
    'It tends to rise, because the plants remove [[CO2]]',
    'Removing [[CO2]] means less carbonic acid, so pH goes up. At night respiration adds [[CO2]] and pH falls.',
  )
  .choice(
    'The pH of a stream drops from 7 to 5 after acidic runoff enters it. Compared with pH 7, the water at pH 5 is...',
    ['Acidic, and a hundred times more acidic', 'Basic, and ten times stronger', 'Neutral', 'Acidic, but only slightly different'],
    'Acidic, and a hundred times more acidic',
    'The pH scale is logarithmic. Each whole number is a 10x change, so two units is 100x.',
  )
  .choice(
    'Why is the ocean becoming more acidic?',
    [
      'It absorbs extra [[CO2]] from the atmosphere',
      'It is losing salt',
      'It is getting colder',
      'Rivers are removing its [[CO2]]',
    ],
    'It absorbs extra [[CO2]] from the atmosphere',
    'Dissolved [[CO2]] forms carbonic acid, which lowers pH.',
  );

// ---------- Turbidity ----------

q.choice(
  'What is turbidity?',
  [
    'How cloudy or murky water is because of suspended particles',
    'How warm the water is',
    'How much salt is in the water',
    'How acidic the water is',
  ],
  'How cloudy or murky water is because of suspended particles',
  'Suspended silt, clay, algae and organic matter scatter light and make water cloudy.',
)
  .classify(
    'What happens to turbidity? {item}',
    ['Turbidity increases', 'Turbidity decreases'],
    [
      ['Erosion from a construction site washes soil into the creek', 'Turbidity increases'],
      ['A heavy storm washes sediment into a river', 'Turbidity increases'],
      ['An algal bloom spreads through a pond', 'Turbidity increases'],
      ['Plants are grown along the stream bank to hold the soil', 'Turbidity decreases'],
      ['Mud slowly settles in a calm pond', 'Turbidity decreases'],
      ['Cattle walk through a stream and stir up the mud', 'Turbidity increases'],
    ],
    true,
  )
  .choice(
    'How does high turbidity affect photosynthesis?',
    [
      'Suspended particles block sunlight, so aquatic plants and algae photosynthesize less',
      'It increases photosynthesis',
      'It has no effect',
      'It adds oxygen directly',
    ],
    'Suspended particles block sunlight, so aquatic plants and algae photosynthesize less',
    'Less light means less photosynthesis, so less oxygen is produced.',
  )
  .multi(
    'Select ALL the ways high turbidity can harm aquatic life.',
    [
      'It blocks light, so plants make less oxygen',
      'Particles absorb heat and warm the water',
      'Sediment can clog fish gills',
      'Sediment can bury fish eggs and insect larvae',
      'It adds extra dissolved oxygen',
    ],
    [
      'It blocks light, so plants make less oxygen',
      'Particles absorb heat and warm the water',
      'Sediment can clog fish gills',
      'Sediment can bury fish eggs and insect larvae',
    ],
    'Turbid water is also warmer, which lowers dissolved oxygen even more.',
  )
  .choice(
    'A Secchi disk is lowered into a pond. It disappears from view at only 0.3 m instead of 3 m. What does this tell you?',
    [
      'The water is more turbid (cloudier)',
      'The water is clearer',
      'The water is more acidic',
      'The water has more oxygen',
    ],
    'The water is more turbid (cloudier)',
    'The less deep you can see the disk, the more particles are suspended in the water.',
  )
  .choice(
    'Turbidity is commonly measured in...',
    ['NTU (nephelometric turbidity units)', 'Degrees Celsius', 'mg/L of oxygen', 'pH units'],
    'NTU (nephelometric turbidity units)',
    'A turbidity meter measures how much light is scattered by particles.',
  );

// ---------- Bio-indicators ----------

q.multi(
  'Select ALL the reasons macroinvertebrates are good indicators of water quality.',
  [
    'They live in the water most of their lives',
    'Most cannot move far, so they cannot escape pollution',
    'Different species tolerate different amounts of pollution',
    'They are large enough to see without a microscope and are easy to collect',
    'They only live in polluted water',
  ],
  [
    'They live in the water most of their lives',
    'Most cannot move far, so they cannot escape pollution',
    'Different species tolerate different amounts of pollution',
    'They are large enough to see without a microscope and are easy to collect',
  ],
  'They show long-term conditions, not just the conditions on the day you test.',
)
  .classify(
    'Is this macroinvertebrate pollution-SENSITIVE or pollution-TOLERANT? {item}',
    ['Pollution-sensitive', 'Pollution-tolerant'],
    [
      ['Mayfly nymph', 'Pollution-sensitive'],
      ['Stonefly nymph', 'Pollution-sensitive'],
      ['Caddisfly larva', 'Pollution-sensitive'],
      ['Midge larva (bloodworm)', 'Pollution-tolerant'],
      ['Aquatic worm', 'Pollution-tolerant'],
      ['Leech', 'Pollution-tolerant'],
    ],
    true,
  )
  .choice(
    'A stream sample contains many mayfly, stonefly and caddisfly nymphs. What does this suggest?',
    [
      'Good water quality',
      'Poor water quality',
      'Salty water',
      'Frozen water',
    ],
    'Good water quality',
    'Pollution-sensitive animals only live where oxygen is high and the water is clean.',
  )
  .choice(
    'A stream sample contains only midge larvae and aquatic worms. What does this suggest?',
    [
      'Poor water quality',
      'Excellent water quality',
      'A healthy, diverse stream',
      'Nothing at all',
    ],
    'Poor water quality',
    'Only pollution-tolerant species survive in low-oxygen, polluted water. Low diversity is a warning sign.',
  )
  .trueFalse(
    'A healthy stream usually has a high diversity of macroinvertebrates, including sensitive species.',
    true,
    'Diversity and the presence of sensitive species point to good water quality.',
  );

// ---------- Interpreting data ----------

q.choice(
  'Which stream appears healthier?',
  ['Stream A', 'Stream B'],
  'Stream A',
  'Stream A is cooler, has high oxygen, low nutrients, low turbidity and pollution-sensitive animals.',
  { visual: READINGS_VISUAL, shuffle: false },
)
  .choice(
    'Which pair of readings in Stream B best fits eutrophication?',
    [
      'High nitrate and phosphate with low dissolved oxygen',
      'Low nitrate with high dissolved oxygen',
      'High pH with low temperature',
      'Low turbidity with many mayflies',
    ],
    'High nitrate and phosphate with low dissolved oxygen',
    'Excess nutrients feed algae. Decomposition of the algae then lowers dissolved oxygen.',
    { visual: READINGS_VISUAL },
  )
  .choice(
    'Which reading in Stream B most likely contributes to its LOW dissolved oxygen? (Choose the best answer.)',
    [
      'The higher temperature',
      'The lower pH',
      'The lower mayfly count',
      'The lower nitrate level',
    ],
    'The higher temperature',
    'Warm water holds less oxygen. (The high nutrients and algae decay also lower it.)',
    { visual: READINGS_VISUAL },
  )
  .choice(
    'Stream B looks cloudy. Which reading measures this?',
    ['Turbidity of 60 NTU', 'pH of 6.9', 'Temperature of 27 °C', 'Dissolved oxygen of 2 mg/L'],
    'Turbidity of 60 NTU',
    'Turbidity is the measure of cloudiness.',
    { visual: READINGS_VISUAL },
  )
  .choice(
    'Stream A is a clean mountain stream. Can people drink the water straight from it?',
    [
      'No. Surface water can contain germs and must be tested and treated first',
      'Yes. Clean-looking water is always safe',
      'Yes. Mayflies make it safe',
      'Yes. Cold water is safe',
    ],
    'No. Surface water can contain germs and must be tested and treated first',
    'Even healthy streams can carry bacteria and parasites from animals. Drinking water must meet standards.',
    { visual: READINGS_VISUAL },
  )
  .choice(
    'The drinking-water limit for nitrate is 10 mg/L. A household well tests at 14 mg/L. What should the family conclude?',
    [
      'The water is not safe to drink until the nitrate is dealt with',
      'The water is safe because 14 is a small number',
      'The water is safe if it is cold',
      'The water is safe if it is boiled (boiling removes nitrate)',
    ],
    'The water is not safe to drink until the nitrate is dealt with',
    '14 is above the 10 mg/L limit. Boiling does not remove nitrate (it can concentrate it). High nitrate is especially dangerous for infants.',
  )
  .choice(
    'Which data would BEST support the claim "Runoff from the new parking lot is harming Lake Clear"?',
    [
      'Turbidity, temperature and oil levels rose after the lot was built, and more at the storm drain outlet',
      'The lot is large',
      'People like the lot',
      'The lake is deep',
    ],
    'Turbidity, temperature and oil levels rose after the lot was built, and more at the storm drain outlet',
    'Good evidence is measured data that compares before and after, and upstream and downstream.',
  )
  .choice(
    'Dissolved oxygen drops, turbidity rises and nitrate rises downstream of a farm. Which interpretation is best supported?',
    [
      'Runoff from the farm is polluting the stream',
      'The stream is getting cleaner',
      'The Moon is affecting the stream',
      'Nothing is changing',
    ],
    'Runoff from the farm is polluting the stream',
    'Sediment and fertilizer from fields explain higher turbidity and nutrients and lower oxygen.',
  );

export const waterQuality: Topic = {
  meta: {
    id: 'water-quality',
    code: 'ESS.8.3.1',
    title: 'Water Quality and Potability',
    summary: 'Temperature, dissolved oxygen, pH, nitrates, phosphates, turbidity, eutrophication and bio-indicators.',
  },
  lesson: {
    slides: [
      {
        title: 'Six tests and one living clue',
        points: [
          'We test water quality with **six measurements**: **temperature, dissolved oxygen, pH, nitrates, phosphates** and **turbidity**.',
          '**Bio-indicators** (living things, especially macroinvertebrates) add a biological clue.',
          '**Potable** means safe to drink. Water has to be tested and treated, because clear water is not always safe.',
        ],
        visual: {
          type: 'table',
          headers: ['Test', 'What it tells you', 'Healthy sign'],
          rows: [
            ['Temperature', 'Heat; affects oxygen and life', 'Cool'],
            ['Dissolved oxygen', 'Oxygen available for aquatic life', 'High (about 5+ mg/L for most fish)'],
            ['pH', 'Acidic or basic', 'About 6.5-8.5'],
            ['Nitrates', 'Nutrient pollution', 'Low'],
            ['Phosphates', 'Nutrient pollution', 'Low'],
            ['Turbidity', 'Cloudiness', 'Low (clear)'],
          ],
        },
        tip: 'T-DO-pH-N-P-T: Temperature, Dissolved Oxygen, pH, Nitrates, Phosphates, Turbidity.',
      },
      {
        title: 'Temperature and dissolved oxygen',
        points: [
          '**Warm** water holds **less** dissolved oxygen. **Salty** water holds less than fresh water. Winter water holds more than summer water.',
          'Oxygen enters water from the **air** (helped by waves and rapids) and from **photosynthesis**.',
          '**Parking lots** and other paved surfaces heat and speed up runoff and carry oil, trash and sediment.',
          'Cutting shade trees and warm discharge from factories cause **thermal pollution**.',
        ],
        visual: {
          type: 'cards',
          cards: [
            { title: 'Raises dissolved oxygen', text: 'Cold water, fast moving water, waves, photosynthesis, fresh water.' },
            { title: 'Lowers dissolved oxygen', text: 'Warm water, salty water, still water, decomposing algae and other waste.' },
          ],
        },
        tip: 'Warm soda goes flat. Warm water holds less gas.',
      },
      {
        title: 'Nutrients and eutrophication',
        points: [
          '**Nitrates** and **phosphates** come from fertilizer, animal waste, sewage and detergent. Rain carries them into water as **runoff**.',
          'Extra nutrients cause an **algal bloom**. The algae die. **Decomposers** use up the oxygen. Fish and other life suffocate. This chain is **eutrophication**.',
          'Thick blooms also block light from plants below.',
        ],
        visual: {
          type: 'cards',
          cards: [
            { title: '1. Excess nutrients', text: 'Fertilizer, waste and sewage runoff.' },
            { title: '2. Algal bloom', text: 'Algae grow explosively.' },
            { title: '3. Die-off', text: 'Algae die and sink.' },
            { title: '4. Decomposition', text: 'Bacteria use up the dissolved oxygen.' },
            { title: '5. Low oxygen', text: 'Fish die. A dead zone forms.' },
          ],
        },
        tip: 'Nutrients, Bloom, Die, Decompose, Dead zone.',
      },
      {
        title: 'pH and turbidity',
        points: [
          '**pH** runs 0-14. **Below 7 is acidic, 7 is neutral, above 7 is basic.** Healthy streams are about 6.5-8.5.',
          'Dissolved **[[CO2]]** makes carbonic acid and **lowers** pH. Photosynthesis removes [[CO2]] and raises pH.',
          '**Turbidity** is cloudiness from suspended particles. Erosion, storms, construction and algae raise it.',
          'High turbidity **blocks sunlight** (less photosynthesis), warms the water and clogs gills.',
        ],
        visual: {
          type: 'table',
          headers: ['pH', 'Meaning', 'Example'],
          rows: [
            ['0-6.9', 'Acidic', 'Lemon juice (2)'],
            ['7', 'Neutral', 'Pure water'],
            ['7.1-14', 'Basic', 'Baking soda (9)'],
          ],
        },
        tip: 'More [[CO2]] in water, more acid, lower pH.',
      },
      {
        title: 'Bio-indicators and reading data',
        points: [
          '**Macroinvertebrates** are good indicators: they live in the water most of their lives, cannot easily escape pollution, and vary in how much pollution they tolerate.',
          '**Sensitive**: mayfly, stonefly, caddisfly (clean, high-oxygen water). **Tolerant**: midge larvae, aquatic worms, leeches (can live in polluted water).',
          'Healthy streams have **high diversity** and sensitive species. Combine all six tests plus bio-indicators before drawing a conclusion.',
        ],
        visual: {
          type: 'table',
          headers: ['Evidence', 'Points to a healthy stream', 'Points to a polluted stream'],
          rows: [
            ['Dissolved oxygen', 'High', 'Low'],
            ['Nutrients', 'Low', 'High'],
            ['Turbidity', 'Low', 'High'],
            ['Temperature', 'Cool', 'Warm'],
            ['Macroinvertebrates', 'Many kinds, including sensitive ones', 'Few kinds, only tolerant ones'],
          ],
        },
        tip: 'Mayflies, stoneflies and caddisflies = clean. Midges and worms = polluted.',
      },
    ],
  },
  questions: q.questions,
};
