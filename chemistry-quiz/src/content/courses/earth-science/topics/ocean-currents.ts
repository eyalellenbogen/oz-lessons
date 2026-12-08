import { QuestionBuilder } from '../../../builder';
import { Topic } from '../../../types';

const q = new QuestionBuilder('ocean-currents');

// ---------- Density: temperature and salinity ----------

q.choice(
  'Which water sample is the MOST dense?',
  ['Cold and salty', 'Warm and salty', 'Cold and fresh', 'Warm and fresh'],
  'Cold and salty',
  'Cooling increases density and dissolved salt increases density. Cold, salty water is the densest.',
)
  .choice(
    'Which water sample is the LEAST dense?',
    ['Warm and fresh', 'Warm and salty', 'Cold and fresh', 'Cold and salty'],
    'Warm and fresh',
    'Warming lowers density and fresh water has less dissolved salt, so warm, fresh water is the lightest.',
  )
  .choice(
    'How does TEMPERATURE affect water density?',
    [
      'Colder water is denser; warmer water is less dense',
      'Warmer water is denser; colder water is less dense',
      'Temperature does not change density',
      'Only boiling water changes density',
    ],
    'Colder water is denser; warmer water is less dense',
    'Warm water expands and its molecules spread out. Cold water is packed closer together.',
    { shuffle: false },
  )
  .choice(
    'How does SALINITY affect water density?',
    [
      'More dissolved salt makes water denser',
      'More dissolved salt makes water less dense',
      'Salt does not change density',
      'Salt makes water float',
    ],
    'More dissolved salt makes water denser',
    'Dissolved salt adds mass without adding much volume, so salty water is denser than fresh water.',
    { shuffle: false },
  )
  .choice(
    'What is salinity?',
    ['The amount of dissolved salts in water', 'The temperature of water', 'The speed of a current', 'The depth of the ocean'],
    'The amount of dissolved salts in water',
    'Average ocean salinity is about 35 parts per thousand (about 3.5%).',
  )
  .classify(
    'What happens to the salinity of surface ocean water? {item}',
    ['Salinity increases', 'Salinity decreases'],
    [
      ['Lots of evaporation in a hot, dry region', 'Salinity increases', 'Water leaves but the salt stays behind.'],
      ['Heavy rainfall', 'Salinity decreases'],
      ['A large river pours fresh water into the sea', 'Salinity decreases'],
      ['Sea ice forms', 'Salinity increases', 'Ice freezes out mostly fresh water and leaves the salt in the water below.'],
      ['Glacier ice melts into the ocean', 'Salinity decreases'],
    ],
    true,
  )
  .choice(
    'Why is density important when studying the ocean?',
    [
      'Denser water sinks and less dense water floats, which creates layers and drives deep currents',
      'It tells us the color of the ocean',
      'It decides how many waves form',
      'It has no effect on currents',
    ],
    'Denser water sinks and less dense water floats, which creates layers and drives deep currents',
    'Density differences make the ocean layered and make cold, salty water sink, which powers deep-ocean circulation.',
  )
  .trueFalse(
    'Dense water sinks beneath less dense water.',
    true,
    'Gravity pulls denser water down, so less dense water floats on top.',
  )
  .choice(
    'Cold water near the poles sinks because it is...',
    ['Denser than the water around it', 'Less dense than the water around it', 'Fresher than the water around it', 'Warmer than the water around it'],
    'Denser than the water around it',
    'Cooling and salt left behind by freezing make polar water dense, so it sinks.',
  );

// ---------- Ocean layers and life ----------

q.classify(
  'Which ocean zone is described? {item}',
  ['Sunlight zone', 'Twilight zone', 'Midnight zone'],
  [
    ['Enough light for photosynthesis; most marine life lives here', 'Sunlight zone'],
    ['Only dim light; not enough for photosynthesis; many animals travel up at night to feed', 'Twilight zone'],
    ['Completely dark, cold and under crushing pressure', 'Midnight zone'],
    ['Roughly the top 200 m', 'Sunlight zone'],
    ['Roughly 200 m to 1,000 m deep', 'Twilight zone'],
    ['Deeper than about 1,000 m', 'Midnight zone'],
    ['Where phytoplankton live', 'Sunlight zone'],
  ],
)
  .choice(
    'Why is biodiversity highest in the sunlight zone?',
    [
      'Sunlight allows photosynthesis, which supports the whole food web, and the water is warmer',
      'There are no predators there',
      'It has the highest pressure',
      'It is the deepest zone',
    ],
    'Sunlight allows photosynthesis, which supports the whole food web, and the water is warmer',
    'Producers (phytoplankton) live only where there is light. Everything else depends on them.',
  )
  .multi(
    'Select ALL the reasons fewer kinds of organisms live in the deep ocean.',
    ['No sunlight', 'Very cold water', 'Extreme pressure', 'Food is scarce', 'Too much oxygen'],
    ['No sunlight', 'Very cold water', 'Extreme pressure', 'Food is scarce'],
    'Deep zones are dark, cold, high pressure and low in food. Only specially adapted organisms survive.',
  )
  .multi(
    'Select ALL the ways organisms in the midnight zone can get food.',
    [
      'Eating marine snow that drifts down',
      'Scavenging dead animals that sink',
      'Eating other animals',
      'Using chemicals from hydrothermal vents (chemosynthesis)',
      'Photosynthesis from sunlight',
    ],
    [
      'Eating marine snow that drifts down',
      'Scavenging dead animals that sink',
      'Eating other animals',
      'Using chemicals from hydrothermal vents (chemosynthesis)',
    ],
    'There is no light for photosynthesis, so food comes from above or from chemicals.',
  )
  .choice(
    'What is marine snow?',
    [
      'A continuous shower of dead plankton, waste and other organic bits sinking from above',
      'Frozen ocean water',
      'Snow that falls on the sea surface',
      'A kind of sea salt',
    ],
    'A continuous shower of dead plankton, waste and other organic bits sinking from above',
    'It looks like white flakes falling through the water, but it is not frozen water.',
  )
  .multi(
    'Select ALL the reasons marine snow is important.',
    [
      'It feeds deep-sea organisms',
      'It carries carbon from the surface down to the deep ocean',
      'It recycles nutrients that decomposers release at depth',
      'It warms the deep ocean',
    ],
    ['It feeds deep-sea organisms', 'It carries carbon from the surface down to the deep ocean', 'It recycles nutrients that decomposers release at depth'],
    'Marine snow is the main food supply of the deep ocean and moves carbon to where it can be stored.',
  )
  .choice(
    'What do we mean when we say the ocean is Earth\'s "carbon sink"?',
    [
      'It absorbs carbon dioxide from the atmosphere and stores carbon',
      'It releases all of its carbon into the air',
      'It makes new carbon atoms',
      'It is made of carbon',
    ],
    'It absorbs carbon dioxide from the atmosphere and stores carbon',
    '[[CO2]] dissolves in surface water, phytoplankton use it, and sinking water and marine snow carry carbon to the deep.',
  )
  .choice(
    'About how much of the [[CO2]] that humans release is absorbed by the ocean?',
    ['Almost none', 'About a quarter to a third', 'About three quarters', 'All of it'],
    'About a quarter to a third',
    'The ocean absorbs roughly a quarter to a third of human [[CO2]] emissions, which slows climate change but also makes the ocean more acidic.',
    { shuffle: false },
  )
  .choice(
    'What is one problem caused by the ocean absorbing extra [[CO2]]?',
    ['The water becomes more acidic', 'The water becomes saltier', 'The water becomes denser', 'The water becomes warmer in the deep'],
    'The water becomes more acidic',
    '[[CO2]] dissolves to form carbonic acid, which lowers the ocean\'s pH.',
  )
  .choice(
    'What is a hydrothermal vent?',
    [
      'A crack in the sea floor where heated water and dissolved chemicals flow out',
      'A hole at the sea surface',
      'An underwater river of fresh water',
      'A cold spring on the beach',
    ],
    'A crack in the sea floor where heated water and dissolved chemicals flow out',
    'Sea water seeps into cracks, is heated by hot rock or magma, and returns loaded with minerals and chemicals.',
  )
  .choice(
    'How do hydrothermal vents support ecosystems where there is no sunlight?',
    [
      'Bacteria use vent chemicals (like hydrogen sulfide) to make food by chemosynthesis, and other animals eat them',
      'Sunlight travels down through the vent',
      'The vents drop marine snow',
      'Animals there do not need food',
    ],
    'Bacteria use vent chemicals (like hydrogen sulfide) to make food by chemosynthesis, and other animals eat them',
    'Chemosynthetic bacteria are the producers. Tube worms, clams, crabs and shrimp depend on them.',
  )
  .choice(
    'Which process lets bacteria at hydrothermal vents make food?',
    ['Chemosynthesis', 'Photosynthesis', 'Evaporation', 'Condensation'],
    'Chemosynthesis',
    'Chemosynthesis uses energy from chemicals instead of from light.',
  )
  .choice(
    'What provides the energy to heat vent water?',
    ['Hot rock or magma under the sea floor', 'The Sun', 'The Moon', 'Ocean waves'],
    'Hot rock or magma under the sea floor',
    'Vents are usually near places where the crust is spreading or volcanic.',
  );

// ---------- Surface currents, Coriolis, gyres, upwelling ----------

q.choice(
  'What causes the Coriolis effect?',
  [
    'Earth\'s rotation',
    'Earth\'s tilt',
    'The Moon\'s gravity',
    'Differences in salinity',
  ],
  'Earth\'s rotation',
  'Earth spins, so moving things like currents and winds are deflected instead of traveling in straight lines.',
)
  .choice(
    'In the NORTHERN Hemisphere, the Coriolis effect deflects moving water to the...',
    ['Right', 'Left', 'South', 'Down'],
    'Right',
    'Northern Hemisphere = right.',
    { shuffle: false },
  )
  .choice(
    'In the SOUTHERN Hemisphere, the Coriolis effect deflects moving water to the...',
    ['Right', 'Left', 'North', 'Up'],
    'Left',
    'Southern Hemisphere = left.',
    { shuffle: false },
  )
  .choice(
    'What is a gyre?',
    [
      'A huge circular system of ocean currents',
      'A deep ocean trench',
      'A type of marine snow',
      'A hydrothermal vent',
    ],
    'A huge circular system of ocean currents',
    'Winds, the Coriolis effect and the shapes of the continents make surface currents loop around each ocean basin.',
  )
  .classify(
    'Which way does the gyre turn? {item}',
    ['Clockwise', 'Counterclockwise'],
    [
      ['The North Atlantic gyre (Northern Hemisphere)', 'Clockwise'],
      ['The South Pacific gyre (Southern Hemisphere)', 'Counterclockwise'],
      ['The North Pacific gyre (Northern Hemisphere)', 'Clockwise'],
      ['The South Atlantic gyre (Southern Hemisphere)', 'Counterclockwise'],
    ],
    true,
  )
  .multi(
    'Select ALL the things that shape the paths of surface currents and gyres.',
    ['Global wind patterns', 'The Coriolis effect', 'The continents blocking the water', 'The color of the ocean'],
    ['Global wind patterns', 'The Coriolis effect', 'The continents blocking the water'],
    'Wind pushes the water, Earth\'s rotation bends it, and land redirects it.',
  )
  .classify(
    'Is this a SURFACE current or a DEEP current? {item}',
    ['Surface current', 'Deep current'],
    [
      ['Driven mainly by wind', 'Surface current'],
      ['Driven mainly by differences in density (temperature and salinity)', 'Deep current'],
      ['Flows in the upper few hundred meters of the ocean', 'Surface current'],
      ['Moves slowly along the ocean floor', 'Deep current'],
      ['The Gulf Stream', 'Surface current'],
      ['Moves water in huge circular gyres', 'Surface current'],
    ],
    true,
  )
  .choice(
    'The Gulf Stream carries warm water from the tropics north along the U.S. East Coast. What kind of current is it?',
    ['A wind-driven surface current', 'A deep density current', 'An upwelling', 'A hydrothermal flow'],
    'A wind-driven surface current',
    'It is part of the North Atlantic gyre and helps warm the climate of the East Coast and Western Europe.',
  )
  .choice(
    'What is UPWELLING?',
    [
      'Cold, nutrient-rich deep water rising to the surface',
      'Warm surface water sinking',
      'Water flowing uphill on land',
      'Rain falling into the ocean',
    ],
    'Cold, nutrient-rich deep water rising to the surface',
    'When surface water is pushed away, deep water rises to replace it.',
  )
  .choice(
    'How does upwelling occur?',
    [
      'Winds push surface water away from the coast, and deep water rises to take its place',
      'Winds push surface water toward the coast, and it sinks',
      'The Sun warms deep water until it rises',
      'Rivers push water up from the bottom',
    ],
    'Winds push surface water away from the coast, and deep water rises to take its place',
    'Moving surface water leaves a gap, and colder water from below fills it.',
  )
  .multi(
    'Select ALL the places where upwelling generally occurs.',
    [
      'Along the western coasts of continents (such as California, Peru and West Africa)',
      'Along the equator',
      'Around Antarctica',
      'In the middle of a calm, warm gyre',
    ],
    [
      'Along the western coasts of continents (such as California, Peru and West Africa)',
      'Along the equator',
      'Around Antarctica',
    ],
    'Wind and Coriolis deflection move surface water away in these regions. The middle of a gyre has little upwelling and is nutrient-poor.',
  )
  .choice(
    'Why is upwelling important?',
    [
      'It brings nutrients to the sunlight zone, which feeds phytoplankton and the food web (great fisheries)',
      'It makes the ocean saltier',
      'It stops currents',
      'It removes oxygen from the ocean',
    ],
    'It brings nutrients to the sunlight zone, which feeds phytoplankton and the food web (great fisheries)',
    'Nutrients build up in deep water. Upwelling returns them to where there is light, so the area teems with life.',
  )
  .choice(
    'Compared with surrounding water, upwelled water is usually...',
    ['Colder and richer in nutrients', 'Warmer and poor in nutrients', 'Fresher and warmer', 'Saltier and poor in nutrients'],
    'Colder and richer in nutrients',
    'It comes from deep down where it is cold and where decomposing material has released nutrients.',
  );

// ---------- Global conveyor belt ----------

q.choice(
  'What drives the global conveyor belt (deep ocean circulation)?',
  [
    'Differences in water density caused by temperature and salinity',
    'Wind blowing on the surface',
    'Tides from the Moon',
    'Earthquakes',
  ],
  'Differences in water density caused by temperature and salinity',
  'It is also called thermohaline circulation: thermo = temperature, haline = salt.',
)
  .choice(
    'Where does cold, salty, dense water sink to start the global conveyor belt?',
    ['Near the poles, such as the North Atlantic and around Antarctica', 'At the equator', 'In the middle of the Pacific', 'In rivers'],
    'Near the poles, such as the North Atlantic and around Antarctica',
    'Polar water is cold, and forming sea ice leaves salt behind, so it becomes dense and sinks.',
  )
  .classify(
    'On the global conveyor belt, is this water warm or cold? {item}',
    ['Warm', 'Cold'],
    [
      ['Surface water near the equator', 'Warm'],
      ['Deep water flowing along the ocean floor', 'Cold'],
      ['Sinking water in the North Atlantic', 'Cold'],
      ['The surface return flow, like the Gulf Stream', 'Warm'],
    ],
    true,
  )
  .choice(
    'Where is nutrient-rich water found on the global conveyor belt?',
    [
      'In the deep water and where it upwells back to the surface',
      'Only in warm surface water',
      'Only at the equator',
      'Nowhere',
    ],
    'In the deep water and where it upwells back to the surface',
    'Sinking marine snow decomposes at depth and fills deep water with nutrients. Upwelling brings them back up.',
  )
  .choice(
    'Which of these CHANGES water density?',
    [
      'Changes in temperature and changes in salinity',
      'Only the depth of the ocean',
      'The color of the water',
      'The shape of the waves',
    ],
    'Changes in temperature and changes in salinity',
    'Heating, cooling, evaporation, rain, ice formation and melting all change temperature or salinity.',
  )
  .multi(
    'Select ALL the things the global conveyor belt moves around the planet.',
    ['Heat', 'Oxygen', 'Nutrients', 'Carbon'],
    ['Heat', 'Oxygen', 'Nutrients', 'Carbon'],
    'It carries warm water poleward, brings oxygen and carbon down to the deep, and returns nutrients to the surface through upwelling.',
  )
  .classify(
    'What does the conveyor belt do for this? {item}',
    [
      'Moves heat from the tropics toward the poles',
      'Carries oxygen into the deep ocean',
      'Returns nutrients to the surface through upwelling',
      'Carries carbon down for long-term storage',
    ],
    [
      ['It helps keep Western Europe warmer than other places that far north.', 'Moves heat from the tropics toward the poles'],
      ['Sinking cold water is rich in dissolved gas from the surface.', 'Carries oxygen into the deep ocean'],
      ['Deep water full of nutrients rises where water is pushed away.', 'Returns nutrients to the surface through upwelling'],
      ['Sinking water dissolved [[CO2]] from the atmosphere, so carbon is stored in the deep.', 'Carries carbon down for long-term storage'],
    ],
  )
  .choice(
    'About how long does one complete trip around the global conveyor belt take?',
    ['About 1,000 years', 'About 1 week', 'About 1 month', 'About 1 year'],
    'About 1,000 years',
    'Deep currents are very slow, so a full loop takes around a thousand years.',
    { shuffle: false },
  )
  .choice(
    'Lots of glacier ice melts and pours fresh water into the North Atlantic. What could this do to the conveyor belt?',
    [
      'Fresher, less dense water could sink less and slow the belt',
      'It would make the belt faster',
      'Nothing at all',
      'It would stop the Coriolis effect',
    ],
    'Fresher, less dense water could sink less and slow the belt',
    'Less salt means less density. Less sinking means less deep-water movement, which could change heat delivery to places like Europe.',
  );

// ---------- Dissolved gases ----------

q.choice(
  'What does it mean to be SOLUBLE?',
  [
    'Able to dissolve in a liquid (like water)',
    'Not able to dissolve',
    'Able to freeze quickly',
    'Able to float',
  ],
  'Able to dissolve in a liquid (like water)',
  'Salt, sugar, oxygen and carbon dioxide are all soluble in water to some degree.',
)
  .choice(
    'How does temperature affect how much gas water can hold?',
    [
      'Cold water holds more dissolved gas than warm water',
      'Warm water holds more dissolved gas than cold water',
      'Temperature has no effect',
      'Only salt water holds gas',
    ],
    'Cold water holds more dissolved gas than warm water',
    'Gases escape from warm water. This is why a warm soda goes flat faster.',
  )
  .choice(
    'As you go DEEPER in the ocean, what happens to dissolved OXYGEN?',
    [
      'It generally decreases',
      'It always increases',
      'It stays exactly the same',
      'It disappears at the surface',
    ],
    'It generally decreases',
    'Oxygen enters at the surface from the air and from photosynthesis. Deeper down, there is no photosynthesis and organisms use up oxygen. (It can rise a little again in very deep, cold polar-sourced water.)',
  )
  .choice(
    'As you go DEEPER in the ocean, what happens to dissolved CARBON DIOXIDE?',
    ['It generally increases', 'It generally decreases', 'It stays exactly the same', 'It turns into oxygen'],
    'It generally increases',
    'Organisms and decomposers release [[CO2]] as they respire, and there is no photosynthesis at depth to remove it. Cold, high-pressure water also holds more gas.',
  )
  .choice(
    'As you go DEEPER in the ocean, what happens to dissolved NITROGEN gas?',
    ['It stays about the same', 'It increases a lot', 'It decreases to zero', 'It turns into oxygen'],
    'It stays about the same',
    'Nitrogen gas is unreactive and is not used up or produced by most organisms, so it changes very little with depth.',
  )
  .choice(
    'Why does dissolved oxygen decrease with depth?',
    [
      'There is no photosynthesis to add it, and animals and decomposers use it up',
      'Oxygen is heavier than water',
      'Fish make more [[CO2]] near the surface',
      'Pressure destroys oxygen atoms',
    ],
    'There is no photosynthesis to add it, and animals and decomposers use it up',
    'Surface water gains oxygen from the air and from photosynthesis. At depth it is only consumed.',
  )
  .choice(
    'Why does dissolved [[CO2]] increase with depth?',
    [
      'Respiration and decomposition add it, and no photosynthesis removes it',
      'Plants make it in the dark',
      'It sinks because it is a solid',
      'It is created by wind',
    ],
    'Respiration and decomposition add it, and no photosynthesis removes it',
    'Marine snow decomposes at depth and releases [[CO2]].',
  )
  .trueFalse(
    'Dissolved nitrogen changes much less with depth than dissolved oxygen or carbon dioxide do.',
    true,
    'Biological activity changes oxygen and [[CO2]], but nitrogen gas is mostly inert.',
  )
  .choice(
    'Why do polar (cold) oceans often hold more dissolved oxygen than tropical (warm) oceans?',
    ['Cold water can dissolve more gas', 'Polar water is saltier', 'Tropical water is too deep', 'Polar water has no organisms'],
    'Cold water can dissolve more gas',
    'Gas solubility goes up as water gets colder.',
  );

export const oceanCurrents: Topic = {
  meta: {
    id: 'ocean-currents',
    code: 'ESS.8.2.2',
    title: 'The Ocean: Density, Currents and Life',
    summary: 'How temperature and salinity drive currents, ocean zones, the Coriolis effect, upwelling and the global conveyor belt.',
  },
  lesson: {
    slides: [
      {
        title: 'Temperature, salinity and density',
        points: [
          '**Density** is how much mass is packed into a space. Dense water sinks. Less dense water floats.',
          '**Colder** water is **denser**. **Saltier** water is **denser**.',
          'Evaporation and sea-ice formation raise salinity. Rain, rivers and melting ice lower it.',
          'Density differences make the ocean **layered** and drive **deep currents**.',
        ],
        visual: {
          type: 'table',
          headers: ['Change', 'Effect on density'],
          rows: [
            ['Water gets colder', 'Denser (sinks)'],
            ['Water gets warmer', 'Less dense (floats)'],
            ['Water gets saltier (evaporation, sea ice forms)', 'Denser'],
            ['Water gets fresher (rain, rivers, melting ice)', 'Less dense'],
          ],
        },
        tip: 'Cold and salty sinks. Warm and fresh floats.',
      },
      {
        title: 'Layers of the ocean and life in the deep',
        points: [
          'The **sunlight zone** (top ~200 m) has light for photosynthesis, so it has the **most life**.',
          'The **twilight zone** (200-1,000 m) is dim. The **midnight zone** (below ~1,000 m) is dark, cold and high pressure.',
          'Deep animals eat **marine snow** (falling dead plankton and waste), scavenge, hunt each other, or live near **hydrothermal vents**.',
        ],
        visual: {
          type: 'table',
          headers: ['Zone', 'Depth', 'Light', 'Life'],
          rows: [
            ['Sunlight', '0-200 m', 'Plenty', 'Most biodiversity; producers live here'],
            ['Twilight', '200-1,000 m', 'Dim, no photosynthesis', 'Many animals rise at night to feed'],
            ['Midnight', 'Below 1,000 m', 'None', 'Few, specially adapted species'],
          ],
        },
      },
      {
        title: 'Marine snow, vents and the carbon sink',
        points: [
          '**Marine snow** feeds the deep ocean and carries **carbon** down from the surface.',
          '**Hydrothermal vents** release hot, chemical-rich water. **Chemosynthetic bacteria** make food from the chemicals, so a food web exists with no sunlight.',
          'The ocean is a **carbon sink**: it absorbs about a quarter to a third of human [[CO2]]. Extra [[CO2]] makes the ocean more **acidic**.',
        ],
        visual: {
          type: 'cards',
          cards: [
            { title: 'Marine snow', text: 'Dead plankton and waste sinking. Food for the deep and a way to move carbon downward.' },
            { title: 'Hydrothermal vent', text: 'Hot water and chemicals from the sea floor. Chemosynthesis feeds tube worms, clams and crabs.' },
            { title: 'Carbon sink', text: 'The ocean absorbs and stores [[CO2]] from the air.' },
          ],
        },
        tip: 'Photosynthesis uses light. Chemosynthesis uses chemicals.',
      },
      {
        title: 'Surface currents, Coriolis, gyres and upwelling',
        points: [
          '**Surface currents** are driven by **wind**. **Deep currents** are driven by **density**.',
          'The **Coriolis effect** (caused by **Earth\'s rotation**) bends currents **right** in the Northern Hemisphere and **left** in the Southern Hemisphere.',
          '**Gyres** are giant circular current systems: **clockwise** in the north, **counterclockwise** in the south.',
          '**Upwelling** brings cold, nutrient-rich deep water up where wind pushes surface water away: western coasts, the equator and Antarctica. It feeds big fisheries.',
        ],
        visual: {
          type: 'table',
          headers: ['', 'Surface currents', 'Deep currents'],
          rows: [
            ['Main driver', 'Wind (plus Coriolis and continents)', 'Density (temperature and salinity)'],
            ['Where', 'Upper few hundred meters', 'Deep ocean and along the sea floor'],
            ['Speed', 'Faster', 'Very slow'],
            ['Example', 'Gulf Stream', 'Global conveyor belt'],
          ],
        },
        tip: 'North = right, clockwise. South = left, counterclockwise.',
      },
      {
        title: 'The global conveyor belt and dissolved gases',
        points: [
          'Cold, salty water sinks near the poles, flows deep along the sea floor, rises (upwells) in other places, and returns as warm surface water. One loop takes about **1,000 years**.',
          'The belt moves **heat**, **oxygen**, **nutrients** and **carbon** around the planet.',
          '**Soluble** means able to dissolve. Cold water holds more gas.',
          'With depth: **oxygen decreases** (no photosynthesis, organisms use it), **carbon dioxide increases** (respiration and decomposition), **nitrogen stays about the same** (unreactive).',
        ],
        visual: {
          type: 'table',
          headers: ['Dissolved gas', 'Change with depth', 'Why'],
          rows: [
            ['Oxygen', 'Decreases', 'Added at the surface; used up by life below'],
            ['Carbon dioxide', 'Increases', 'Released by respiration and decomposition; no photosynthesis to remove it'],
            ['Nitrogen', 'About the same', 'Mostly unreactive'],
          ],
        },
        tip: 'Down deep: [[O2]] down, [[CO2]] up, [[N2]] steady.',
      },
    ],
  },
  questions: q.questions,
};
