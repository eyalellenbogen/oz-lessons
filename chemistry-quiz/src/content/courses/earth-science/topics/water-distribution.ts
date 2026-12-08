import { QuestionBuilder } from '../../../builder';
import { Topic } from '../../../types';

const q = new QuestionBuilder('water-distribution');

// ---------- Earth's water ----------

q.choice(
  'About what percent of Earth\'s water is salt water?',
  ['About 3%', 'About 25%', 'About 50%', 'About 97%'],
  'About 97%',
  'Roughly 97% of Earth\'s water is salty (mostly the oceans). Only about 3% is fresh water.',
  { shuffle: false },
)
  .choice(
    'About what percent of Earth\'s water is fresh water?',
    ['About 3%', 'About 25%', 'About 50%', 'About 97%'],
    'About 3%',
    'Only about 3% of Earth\'s water is fresh.',
    { shuffle: false },
  )
  .choice(
    'Where is most of Earth\'s FRESH water stored?',
    ['Glaciers and ice caps', 'Lakes and rivers', 'Groundwater', 'The atmosphere'],
    'Glaciers and ice caps',
    'About two-thirds of fresh water is frozen in glaciers and ice caps.',
  )
  .choice(
    'Which is the second-largest store of fresh water on Earth?',
    ['Groundwater', 'Lakes', 'Rivers', 'Clouds'],
    'Groundwater',
    'Groundwater holds almost all of the liquid fresh water. Lakes, rivers and the atmosphere hold a tiny share.',
  )
  .choice(
    'Why can people NOT use most of Earth\'s water?',
    [
      'Most is salty, and most of the fresh water is frozen or deep underground',
      'Most of it is polluted',
      'Most of it is in the atmosphere',
      'Most of it is trapped in plants',
    ],
    'Most is salty, and most of the fresh water is frozen or deep underground',
    'About 97% is salt water, and most of the remaining 3% is locked in ice or underground. Less than 1% is easy to reach.',
  )
  .trueFalse(
    'Most of Earth\'s fresh water is found in lakes and rivers.',
    false,
    'Lakes and rivers hold only a tiny fraction. Most fresh water is in ice and groundwater.',
  )
  .trueFalse(
    'Less than 1% of all the water on Earth is easily accessible fresh water.',
    true,
    'Accessible fresh water (surface water and shallow groundwater) is a very small slice of the total.',
  )
  .classify(
    'Which type of water is this? {item}',
    ['Salt water', 'Frozen fresh water', 'Liquid fresh water'],
    [
      ['Ocean', 'Salt water'],
      ['Glacier', 'Frozen fresh water'],
      ['Polar ice cap', 'Frozen fresh water'],
      ['Groundwater in an aquifer', 'Liquid fresh water'],
      ['A freshwater river', 'Liquid fresh water'],
      ['Sea water', 'Salt water'],
    ],
  );

// ---------- Water cycle ----------

q.classify(
  'Which step of the water cycle is this? {item}',
  ['Evaporation', 'Condensation', 'Precipitation', 'Transpiration', 'Runoff', 'Infiltration'],
  [
    ['Heat from the Sun turns liquid water in a lake into water vapor.', 'Evaporation'],
    ['Water vapor cools and turns into tiny droplets that form clouds.', 'Condensation'],
    ['Rain, snow, sleet or hail falls from clouds.', 'Precipitation'],
    ['Plants release water vapor through their leaves.', 'Transpiration'],
    ['Rain that does not soak in flows over the land into streams.', 'Runoff'],
    ['Water soaks down through the soil and recharges groundwater.', 'Infiltration'],
  ],
)
  .choice(
    'What happens to water molecules during EVAPORATION?',
    [
      'They gain energy, move faster and escape as a gas',
      'They lose energy, slow down and clump together',
      'They break apart into hydrogen and oxygen atoms',
      'They stop moving',
    ],
    'They gain energy, move faster and escape as a gas',
    'Heat energy makes liquid molecules move faster until they break free as water vapor. The molecules stay water molecules.',
  )
  .choice(
    'What happens to water molecules during CONDENSATION?',
    [
      'They lose energy, slow down and come together as liquid droplets',
      'They gain energy and escape as a gas',
      'They are destroyed',
      'They turn into salt',
    ],
    'They lose energy, slow down and come together as liquid droplets',
    'Cooling takes energy away. Slower vapor molecules stick together and form liquid droplets (clouds, dew).',
  )
  .choice(
    'Why does precipitation fall from a cloud?',
    [
      'Droplets grow heavy enough that gravity pulls them down',
      'The Sun pushes them down',
      'They evaporate',
      'The wind removes their energy',
    ],
    'Droplets grow heavy enough that gravity pulls them down',
    'Droplets collide and combine until they are too heavy to stay in the air.',
  )
  .multi(
    'Select the TWO processes that move water into the atmosphere as vapor.',
    ['Evaporation', 'Transpiration', 'Condensation', 'Infiltration', 'Runoff'],
    ['Evaporation', 'Transpiration'],
    'Evaporation (from water surfaces) and transpiration (from plants) add vapor to the air. Condensation turns vapor back into liquid.',
  )
  .choice(
    'What is the main source of energy that drives the water cycle?',
    ['The Sun', 'The Moon', 'Earth\'s magnetic field', 'Wind turbines'],
    'The Sun',
    'The Sun\'s heat evaporates water. Gravity then pulls precipitation and runoff downhill.',
  )
  .choice(
    'Does evaporation absorb or release energy?',
    ['It absorbs energy', 'It releases energy'],
    'It absorbs energy',
    'Water must absorb heat to change from liquid to gas. Condensation does the opposite and releases energy.',
    { shuffle: false },
  )
  .trueFalse(
    'In the water cycle, water is constantly created and used up.',
    false,
    'Water is recycled. The same water keeps moving between the ocean, air, land and living things.',
  )
  .choice(
    'Water that moves downward through soil and rock until it reaches the water table is called...',
    ['Infiltration / percolation', 'Evaporation', 'Transpiration', 'Condensation'],
    'Infiltration / percolation',
    'Infiltration is water soaking in. Percolation is that water moving down to the saturated zone.',
  );

// ---------- Estuaries ----------

q.choice(
  'What is an estuary?',
  [
    'A coastal area where a river meets the ocean and fresh and salt water mix',
    'A deep trench in the ocean floor',
    'A lake that has no outlet',
    'Underground water stored in rock',
  ],
  'A coastal area where a river meets the ocean and fresh and salt water mix',
  'Estuaries form where rivers flow into the sea. Tides push salt water in and the river pushes fresh water out.',
)
  .choice(
    'The mix of fresh and salt water in an estuary is called...',
    ['Brackish water', 'Distilled water', 'Groundwater', 'Brine'],
    'Brackish water',
    'Brackish water is saltier than a river but less salty than the open ocean.',
  )
  .multi(
    'Select ALL the ways estuaries are important for the ENVIRONMENT.',
    [
      'They are nurseries where young fish and shellfish grow',
      'Marsh plants filter pollution and trap sediment',
      'They are habitat for migrating birds and other wildlife',
      'Wetlands there soak up storm surge and flood water',
      'They create hydrothermal vents',
      'They stop all rivers from reaching the ocean',
    ],
    [
      'They are nurseries where young fish and shellfish grow',
      'Marsh plants filter pollution and trap sediment',
      'They are habitat for migrating birds and other wildlife',
      'Wetlands there soak up storm surge and flood water',
    ],
    'Estuaries are some of the most productive habitats on Earth and also protect the coast.',
  )
  .multi(
    'Select ALL the ways estuaries are important for HUMANS.',
    [
      'Seafood and the fishing industry',
      'Recreation and tourism',
      'Ports and shipping',
      'Protection of homes from storms and flooding',
      'A source of drinking water that needs no treatment',
    ],
    [
      'Seafood and the fishing industry',
      'Recreation and tourism',
      'Ports and shipping',
      'Protection of homes from storms and flooding',
    ],
    'Brackish estuary water is not drinkable, but estuaries support jobs, food and storm protection.',
  )
  .choice(
    'Why are estuaries called "nurseries of the sea"?',
    [
      'They are calm, shallow, nutrient-rich and protected, so young animals can grow safely',
      'They are the deepest part of the ocean',
      'Only adult animals live there',
      'They have no predators at all',
    ],
    'They are calm, shallow, nutrient-rich and protected, so young animals can grow safely',
    'Many fish, crabs and shrimp spend their early life in estuaries before moving to the open ocean.',
  )
  .choice(
    'Which is the major estuary system in North Carolina?',
    ['Albemarle-Pamlico Sound', 'Great Lakes', 'Chesapeake Bay', 'Gulf of Mexico'],
    'Albemarle-Pamlico Sound',
    'The Albemarle-Pamlico estuarine system on the NC coast is one of the largest estuary systems in the United States. Chesapeake Bay is in Maryland and Virginia.',
  )
  .trueFalse(
    'The salinity of an estuary is between the salinity of the river and the salinity of the ocean.',
    true,
    'Estuary water is a mix, so it is saltier than the river and fresher than the sea. It changes with the tides.',
  )
  .choice(
    'How do marsh plants help keep estuary water clean?',
    [
      'They slow the water and trap sediment and absorb pollutants',
      'They add salt to the water',
      'They remove all fish',
      'They make the water warmer',
    ],
    'They slow the water and trap sediment and absorb pollutants',
    'Dense plants act like a natural filter between the land and the open water.',
  );

// ---------- River basins and watersheds ----------

q.choice(
  'What is a watershed?',
  [
    'All the land that drains into one body of water, such as a creek or river',
    'A man-made water tank',
    'The deepest part of a river',
    'Water stored underground',
  ],
  'All the land that drains into one body of water, such as a creek or river',
  'Rain that falls anywhere in a watershed flows downhill toward the same outlet.',
)
  .choice(
    'What is a river basin?',
    [
      'A large area drained by a major river and all of its tributaries',
      'A small puddle in a stream',
      'The mouth of a river',
      'A kind of estuary',
    ],
    'A large area drained by a major river and all of its tributaries',
    'A river basin contains the main river plus every creek and stream that feeds it.',
  )
  .choice(
    'What is the difference between a river basin and a watershed?',
    [
      'A river basin is a large drainage area made up of many smaller watersheds',
      'A watershed is always larger than a river basin',
      'A river basin is underground and a watershed is above ground',
      'There is no relationship between them',
    ],
    'A river basin is a large drainage area made up of many smaller watersheds',
    'Both are drainage areas. A watershed can be any size (even a tiny creek). A river basin is the big one that contains many watersheds.',
  )
  .choice(
    'What usually separates one watershed from the next?',
    ['A ridge or high ground (a divide)', 'A road', 'A county line', 'The water table'],
    'A ridge or high ground (a divide)',
    'Water flows downhill, so high ground sends rain in different directions into different watersheds.',
  )
  .choice(
    'A small creek behind your school has its own watershed. That watershed is part of...',
    ['A larger river basin', 'An aquifer', 'An estuary only', 'A glacier'],
    'A larger river basin',
    'Small watersheds nest inside larger ones, and all of them make up the river basin.',
  )
  .choice(
    'Pollution dumped into a stream high in a watershed will most likely affect...',
    ['Everyone downstream', 'Only the place it was dumped', 'Only people upstream', 'Nobody'],
    'Everyone downstream',
    'Everything in a watershed flows to the same outlet, so upstream pollution travels downstream.',
  )
  .choice(
    'A smaller stream that flows into a larger river is called a...',
    ['Tributary', 'Aquifer', 'Delta', 'Divide'],
    'Tributary',
    'Tributaries feed larger rivers and are part of the same basin.',
  )
  .choice(
    'About how many major river basins does North Carolina have?',
    ['5', '10', '17', '50'],
    '17',
    'North Carolina has 17 major river basins, such as the Neuse, Cape Fear, Catawba and Yadkin-Pee Dee.',
    { shuffle: false },
  )
  .trueFalse(
    'Every river basin is made up of smaller watersheds.',
    true,
    'Each tributary has its own watershed, and together they form the basin.',
  );

// ---------- Wetlands ----------

q.choice(
  'What is a wetland?',
  [
    'Land that is covered or saturated with water for at least part of the year and supports water-loving plants',
    'Land that is always completely dry',
    'The deep ocean',
    'A man-made reservoir only',
  ],
  'Land that is covered or saturated with water for at least part of the year and supports water-loving plants',
  'Swamps, marshes and bogs are wetlands. They have waterlogged soil and plants adapted to it.',
)
  .choice(
    'When do wetlands form?',
    [
      'Where the water table is at or near the land surface',
      'Where the water table is very deep',
      'Only on mountain tops',
      'Only where there is no rain',
    ],
    'Where the water table is at or near the land surface',
    'Wetlands form in low, flat areas, depressions and along rivers or coasts where the water table reaches or sits just below the surface.',
  )
  .choice(
    'What is the relationship between a wetland and the water table?',
    [
      'The water table is at or above the ground in a wetland',
      'Wetlands have no connection to the water table',
      'Wetlands are always far above the water table',
      'The water table is always below a wetland\'s soil',
    ],
    'The water table is at or above the ground in a wetland',
    'A wetland exists because the water table reaches the surface. If the water table drops, the wetland can dry up.',
  )
  .choice(
    'If the water table drops far below the surface for a long time, what will probably happen to a wetland?',
    ['It dries up', 'It gets bigger', 'It turns into an estuary', 'Nothing'],
    'It dries up',
    'No water at the surface means the wetland can no longer be saturated.',
  )
  .multi(
    'Select ALL the ways wetlands benefit the water table and water supply.',
    [
      'They soak up floodwater and release it slowly',
      'They let water seep down to recharge groundwater',
      'They help keep the water table from dropping in dry periods',
      'They filter sediment and pollutants',
      'They lower the water table permanently',
    ],
    [
      'They soak up floodwater and release it slowly',
      'They let water seep down to recharge groundwater',
      'They help keep the water table from dropping in dry periods',
      'They filter sediment and pollutants',
    ],
    'Wetlands act like sponges. They hold water, recharge aquifers and clean the water that passes through.',
  )
  .choice(
    'Wetlands are often described as being like a...',
    ['Sponge', 'Funnel', 'Faucet', 'Mirror'],
    'Sponge',
    'They soak up extra water and release it slowly.',
  )
  .classify(
    'Which kind of wetland is described? {item}',
    ['Swamp', 'Marsh', 'Bog'],
    [
      ['Dominated by trees and shrubs, like a cypress forest in standing water', 'Swamp'],
      ['Dominated by grasses and reeds, often soft and treeless', 'Marsh'],
      ['Acidic, spongy ground covered in peat and moss', 'Bog'],
    ],
  )
  .trueFalse(
    'A wetland must have standing water on top of it every day of the year.',
    false,
    'Wetlands must be saturated or covered for at least part of the year. Some are only wet in certain seasons.',
  );

// ---------- Groundwater: aquifers ----------

q.choice(
  'What is an aquifer?',
  [
    'An underground layer of rock or sediment that stores and carries usable groundwater',
    'A river that flows underground in a tunnel only',
    'A water treatment plant',
    'A type of cloud',
  ],
  'An underground layer of rock or sediment that stores and carries usable groundwater',
  'Aquifers hold groundwater in the spaces between grains or in cracks. People pump water out of them with wells.',
)
  .choice(
    'Which material would make the BEST aquifer?',
    ['Sand and gravel', 'Clay', 'Solid unbroken granite', 'Shale'],
    'Sand and gravel',
    'Sand and gravel have big connected spaces, so they hold water and let it flow. Clay, shale and solid rock block water.',
  )
  .classify(
    'Is this describing porosity or permeability? {item}',
    ['Porosity', 'Permeability'],
    [
      ['How much open space a material has to hold water', 'Porosity'],
      ['How easily water can flow through connected spaces', 'Permeability'],
      ['Clay can hold lots of water but water cannot move through it easily', 'Permeability', 'Clay is porous but not permeable.'],
    ],
    true,
  )
  .choice(
    'What is the zone of an aquifer where all the spaces are filled with water called?',
    ['The saturated zone', 'The unsaturated zone', 'The estuary', 'The divide'],
    'The saturated zone',
    'The saturated zone is below the water table. Every space is full of water.',
  )
  .choice(
    'What is the main difference between a CONFINED and an UNCONFINED aquifer?',
    [
      'A confined aquifer has an impermeable layer (like clay or rock) above it; an unconfined aquifer does not',
      'A confined aquifer is on the surface',
      'An unconfined aquifer has no water in it',
      'There is no difference',
    ],
    'A confined aquifer has an impermeable layer (like clay or rock) above it; an unconfined aquifer does not',
    'A confining layer traps the water below it. An unconfined aquifer is open to the surface above, so rain soaks straight in.',
  )
  .classify(
    'Which aquifer is described? {item}',
    ['Confined aquifer', 'Unconfined aquifer'],
    [
      ['It has an impermeable layer of clay or rock above it', 'Confined aquifer'],
      ['Its top surface is the water table', 'Unconfined aquifer'],
      ['Rain soaks straight down into it from directly above', 'Unconfined aquifer'],
      ['Its water is under pressure', 'Confined aquifer'],
      ['It is usually reached by a well that must be drilled through a confining layer', 'Confined aquifer'],
      ['It is more easily polluted from the surface above', 'Unconfined aquifer'],
    ],
    true,
  )
  .choice(
    'How do people tap into an UNCONFINED aquifer?',
    [
      'Dig or drill a well down below the water table and pump water up',
      'Drill through a clay layer and wait for water to shoot up',
      'Collect rain in barrels',
      'Dig a trench on the surface',
    ],
    'Dig or drill a well down below the water table and pump water up',
    'A normal (water table) well reaches into the saturated zone. A pump lifts the water.',
  )
  .choice(
    'How do people tap into a CONFINED aquifer?',
    [
      'Drill a well through the confining layer. Pressure may push water up (an artesian well)',
      'Wait for it to rain',
      'Dig a shallow hole near a river',
      'They cannot be tapped',
    ],
    'Drill a well through the confining layer. Pressure may push water up (an artesian well)',
    'Water in a confined aquifer is under pressure, so it can rise in the well or even flow out without pumping.',
  )
  .choice(
    'An artesian well gets its water from...',
    ['A confined aquifer under pressure', 'A river', 'Rainwater tanks', 'The ocean'],
    'A confined aquifer under pressure',
    'The pressure is what lets the water rise on its own.',
  )
  .choice(
    'Which kind of aquifer is usually MORE easily contaminated by surface pollution?',
    ['Unconfined', 'Confined'],
    'Unconfined',
    'Nothing blocks pollution from soaking down into an unconfined aquifer. A confining layer gives a confined aquifer some protection.',
    { shuffle: false },
  );

// ---------- Groundwater: water table ----------

q.choice(
  'What is the water table?',
  [
    'The top of the saturated zone underground',
    'A flat table used for water experiments',
    'The surface of the ocean',
    'The bottom of an aquifer',
  ],
  'The top of the saturated zone underground',
  'Below the water table the ground is saturated with groundwater.',
)
  .choice(
    'What does the water table separate?',
    [
      'The unsaturated zone above from the saturated zone below',
      'Fresh water from salt water',
      'Rivers from lakes',
      'Clouds from rain',
    ],
    'The unsaturated zone above from the saturated zone below',
    'Above the water table the pores hold both air and water. Below it, they are completely filled with water.',
  )
  .choice(
    'Where the water table meets the land surface, you often find...',
    ['Springs, streams, lakes or wetlands', 'Deserts', 'Glaciers', 'Volcanoes'],
    'Springs, streams, lakes or wetlands',
    'Groundwater reaches the surface there, so water appears on the land.',
  )
  .multi(
    'Select ALL the things that can change the level of the water table.',
    [
      'Rainfall and drought',
      'Pumping water out of wells',
      'Paving over land with asphalt and concrete',
      'The season of the year',
      'Phase of the Moon',
    ],
    ['Rainfall and drought', 'Pumping water out of wells', 'Paving over land with asphalt and concrete', 'The season of the year'],
    'Recharge (rain, infiltration, wetlands) raises it. Drought, heavy pumping and impermeable surfaces lower it.',
  )
  .classify(
    'What happens to the water table? {item}',
    ['It rises', 'It falls'],
    [
      ['A long drought', 'It falls'],
      ['Months of steady heavy rain on soil that can soak it up', 'It rises'],
      ['A town pumps out more water than rain puts back', 'It falls', 'This is called overdrafting.'],
      ['A wetland upstream is restored', 'It rises'],
      ['A large area is covered with parking lots and roofs', 'It falls', 'Water runs off instead of soaking in.'],
      ['Spring snow melts and soaks into the ground', 'It rises'],
    ],
    true,
  )
  .classify(
    'Is this a PRO or a CON of a HIGH water table? {item}',
    ['Pro', 'Con'],
    [
      ['Wells are shallow and cheap to dig', 'Pro'],
      ['Streams and wetlands keep flowing in dry weather', 'Pro'],
      ['Plant roots can reach water easily', 'Pro'],
      ['Basements and foundations flood', 'Con'],
      ['Septic systems fail because the soil is already soaked', 'Con'],
      ['Soil is too soggy to build on', 'Con'],
      ['Pollution on the surface reaches groundwater quickly', 'Con'],
    ],
    true,
  )
  .classify(
    'Is this a PRO or a CON of a LOW water table? {item}',
    ['Pro', 'Con'],
    [
      ['Basements stay dry and flooding is less likely', 'Pro'],
      ['Land is easier to build on', 'Pro'],
      ['Wells can run dry', 'Con'],
      ['Deeper, more expensive wells are needed', 'Con'],
      ['Streams and wetlands can dry up', 'Con'],
      ['Near the coast, salt water can move into wells', 'Con'],
    ],
    true,
  )
  .choice(
    'A farmer\'s well went dry during a drought. What most likely happened?',
    [
      'The water table dropped below the bottom of the well',
      'The well filled with salt',
      'The aquifer turned into a wetland',
      'The water table rose above the well',
    ],
    'The water table dropped below the bottom of the well',
    'A well only works if it reaches into the saturated zone. When the water table falls below it, the well runs dry.',
  )
  .choice(
    'A neighborhood is built on a very high water table. Which problem is most likely?',
    ['Flooded basements and failing septic systems', 'Wells running dry', 'Deeper wells needed', 'Less runoff'],
    'Flooded basements and failing septic systems',
    'When the water table is near the surface, the ground has little room to soak up extra water.',
  );

export const waterDistribution: Topic = {
  meta: {
    id: 'water-distribution',
    code: 'ESS.8.2.1',
    title: 'Water on Earth: Distribution and Watersheds',
    summary: 'Where Earth\'s water is, the water cycle, estuaries, river basins, wetlands, aquifers and the water table.',
  },
  lesson: {
    slides: [
      {
        title: 'Where is Earth\'s water?',
        points: [
          'About **97%** of Earth\'s water is **salt water** (mostly oceans). Only about **3%** is **fresh**.',
          'Most fresh water is **frozen** in glaciers and ice caps. Most of the rest is **groundwater**.',
          'Lakes, rivers and the atmosphere hold a tiny share. **Less than 1%** of all water is easy for people to use.',
        ],
        visual: {
          type: 'table',
          headers: ['Source', 'Share', 'Type'],
          rows: [
            ['Oceans', '~97% of all water', 'Salt'],
            ['Glaciers and ice caps', '~2% of all water (about two-thirds of fresh water)', 'Fresh, frozen'],
            ['Groundwater', '~1% of all water (most of the liquid fresh water)', 'Fresh (some salty)'],
            ['Lakes, rivers, soil, air', 'Much less than 1%', 'Fresh'],
          ],
        },
        tip: '97 salt, 3 fresh. Of the fresh, most is ice, then groundwater.',
      },
      {
        title: 'The water cycle: what the molecules do',
        points: [
          'The **Sun** gives the energy. **Gravity** pulls water down. Water is recycled, never used up.',
          '**Evaporation:** molecules gain energy, speed up and escape as vapor. **Transpiration** is evaporation from plants.',
          '**Condensation:** vapor loses energy, slows and clumps into droplets (clouds). **Precipitation:** heavy droplets fall.',
          '**Runoff** flows over land. **Infiltration** soaks into soil and recharges groundwater.',
        ],
        visual: {
          type: 'cards',
          cards: [
            { title: 'Evaporation / transpiration', text: 'Liquid becomes vapor. Molecules gain energy.' },
            { title: 'Condensation', text: 'Vapor becomes liquid droplets. Molecules lose energy.' },
            { title: 'Precipitation', text: 'Rain, snow, sleet or hail falls.' },
            { title: 'Runoff', text: 'Water flows over the surface to streams and rivers.' },
            { title: 'Infiltration', text: 'Water soaks down to the water table.' },
          ],
        },
        tip: 'Evaporation = energy IN (speeds up). Condensation = energy OUT (slows down).',
      },
      {
        title: 'Watersheds, river basins and estuaries',
        points: [
          'A **watershed** is all the land that drains to one body of water. A **river basin** is a large area drained by a river and all its **tributaries**, so a basin is made of many watersheds.',
          'High ground (a **divide**) separates watersheds. Pollution upstream flows **downstream**.',
          'An **estuary** is where a river meets the ocean. The mix of fresh and salt water is **brackish**.',
          'Estuaries are **nurseries** for young animals, filter pollution, and buffer storms. People use them for seafood, ports and recreation.',
        ],
        visual: {
          type: 'cards',
          cards: [
            { title: 'Watershed', text: 'Any size. All land that drains to the same creek or river.' },
            { title: 'River basin', text: 'Large. A major river plus all of its tributaries and watersheds.' },
            { title: 'Estuary', text: 'River meets ocean. Brackish, calm and full of life. NC has the Albemarle-Pamlico system.' },
          ],
        },
        tip: 'Basin = big. Watershed = any size. Basins contain watersheds.',
      },
      {
        title: 'Groundwater: aquifers and the water table',
        points: [
          'An **aquifer** is underground rock or sediment that holds and carries groundwater. Good aquifers are **porous** (open spaces) and **permeable** (spaces connected).',
          'The **water table** is the top of the **saturated zone**. It separates the **unsaturated zone** (air and water) above from the **saturated zone** (all water) below.',
          'An **unconfined** aquifer is open to the surface and its top is the water table. A **confined** aquifer is trapped under a layer of clay or rock and the water is under pressure.',
        ],
        visual: {
          type: 'table',
          headers: ['', 'Unconfined aquifer', 'Confined aquifer'],
          rows: [
            ['Layer above', 'None that blocks water', 'Impermeable (clay or rock)'],
            ['Recharge', 'Rain soaks straight down', 'Only where it reaches the surface, often far away'],
            ['Water pressure', 'Normal', 'Under pressure'],
            ['How we tap it', 'Well below the water table, pump water up', 'Drill through the confining layer (artesian well)'],
            ['Pollution risk', 'Higher', 'Lower'],
          ],
        },
        tip: 'Confined = Capped by a confining layer.',
      },
      {
        title: 'Wetlands and the water table: high vs low',
        points: [
          '**Wetlands** form where the water table is at or near the surface. They act like **sponges**: they absorb floods, recharge groundwater and filter pollution.',
          'Water table level rises with rain, snow melt and wetlands. It falls with drought, heavy pumping and paved surfaces.',
        ],
        visual: {
          type: 'table',
          headers: ['', 'Pros', 'Cons'],
          rows: [
            ['High water table', 'Shallow, cheap wells. Streams and wetlands stay full. Plants get water.', 'Flooded basements. Septic failure. Soggy ground. Pollution reaches groundwater fast.'],
            ['Low water table', 'Fewer floods. Easy to build on.', 'Wells go dry or must be deeper. Streams and wetlands dry up. Salt water can enter coastal wells.'],
          ],
        },
        tip: 'High = too much water at the surface. Low = not enough water to reach.',
      },
    ],
  },
  questions: q.questions,
};
