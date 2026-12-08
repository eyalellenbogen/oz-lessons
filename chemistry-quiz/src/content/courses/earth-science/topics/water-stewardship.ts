import { QuestionBuilder } from '../../../builder';
import { Topic } from '../../../types';

const q = new QuestionBuilder('water-stewardship');

const STEPS = ['Coagulation', 'Flocculation', 'Sedimentation', 'Filtration', 'Disinfection'];

// ---------- Water footprint and virtual water ----------

q.choice(
  'What is a water footprint?',
  [
    'The total amount of fresh water used to produce the goods and services a person, group or country uses',
    'The mark a wet shoe leaves',
    'The size of a lake',
    'The depth of the water table',
  ],
  'The total amount of fresh water used to produce the goods and services a person, group or country uses',
  'It counts water used directly at home and the hidden water used to make everything we buy and eat.',
)
  .multi(
    'Select the THREE categories of a water footprint.',
    ['Blue water', 'Green water', 'Grey water', 'Red water', 'Black water'],
    ['Blue water', 'Green water', 'Grey water'],
    'Blue = surface and groundwater used. Green = rainwater stored in soil and used by plants. Grey = fresh water needed to dilute pollution.',
  )
  .classify(
    'Which water footprint category is this? {item}',
    ['Blue water', 'Green water', 'Grey water'],
    [
      ['Water pumped from an aquifer to irrigate a field', 'Blue water'],
      ['Rain that soaks into the soil and is used by growing corn', 'Green water'],
      ['The fresh water needed to dilute fertilizer runoff until it meets safe standards', 'Grey water'],
      ['River water that a factory uses to make a product', 'Blue water'],
      ['Rainwater that waters a rain-fed wheat field', 'Green water'],
      ['The fresh water needed to dilute a factory\'s wastewater to a safe level', 'Grey water'],
    ],
  )
  .choice(
    'What is virtual water?',
    [
      'The hidden water used to grow, make and transport the things we buy and eat',
      'Water you see on a computer screen',
      'Water that has been filtered',
      'Water vapor in the air',
    ],
    'The hidden water used to grow, make and transport the things we buy and eat',
    'Virtual (embedded) water is part of the water footprint of food, clothing and products even though you never see it.',
  )
  .choice(
    'Which of these has the LARGEST virtual water footprint?',
    ['A hamburger', 'An apple', 'A glass of tap water', 'A sheet of paper'],
    'A hamburger',
    'Beef takes huge amounts of water to raise the cattle and grow their feed. A hamburger needs hundreds of gallons.',
  )
  .multi(
    'Select ALL the ways a person can reduce their water footprint.',
    [
      'Fix leaks and take shorter showers',
      'Eat less meat and waste less food',
      'Buy fewer new products and reuse or repair things',
      'Run the tap while brushing teeth',
    ],
    [
      'Fix leaks and take shorter showers',
      'Eat less meat and waste less food',
      'Buy fewer new products and reuse or repair things',
    ],
    'Both direct use (at home) and indirect use (food and products) matter.',
  )
  .trueFalse(
    'Most of a person\'s water footprint comes from direct water use like showers and toilets.',
    false,
    'Most of it is virtual water in food and products. Direct home use is the smaller part.',
  )
  .classify(
    'Is this DIRECT or INDIRECT (virtual) water use? {item}',
    ['Direct water use', 'Indirect (virtual) water use'],
    [
      ['Taking a shower', 'Direct water use'],
      ['Watering the lawn', 'Direct water use'],
      ['The water used to grow the cotton in a T-shirt', 'Indirect (virtual) water use'],
      ['The water used to raise the cattle for a burger', 'Indirect (virtual) water use'],
      ['Flushing a toilet', 'Direct water use'],
      ['The water used to make a smartphone', 'Indirect (virtual) water use'],
    ],
    true,
  );

// ---------- Point and non-point source pollution ----------

q.choice(
  'What is POINT source pollution?',
  [
    'Pollution that comes from a single, identifiable source like a pipe',
    'Pollution that comes from many scattered sources',
    'Pollution that only comes from the air',
    'Pollution that is not harmful',
  ],
  'Pollution that comes from a single, identifiable source like a pipe',
  'You can point to the exact place it enters the water.',
)
  .choice(
    'What is NON-POINT source pollution?',
    [
      'Pollution that comes from many scattered sources and is carried by runoff',
      'Pollution from a single pipe',
      'Pollution that only affects the ocean',
      'Pollution caused by volcanoes only',
    ],
    'Pollution that comes from many scattered sources and is carried by runoff',
    'Rain washes pollutants off the land from many places, so there is no single pipe to point at.',
  )
  .classify(
    'Is this a POINT or NON-POINT source of pollution? {item}',
    ['Point source', 'Non-point source'],
    [
      ['A pipe discharging wastewater from a factory', 'Point source'],
      ['The outfall pipe of a sewage treatment plant', 'Point source'],
      ['A leaking underground fuel tank', 'Point source'],
      ['Fertilizer washing off many farm fields', 'Non-point source'],
      ['Oil, trash and chemicals washed off roads and parking lots by rain', 'Non-point source'],
      ['Pet waste and lawn chemicals washing into storm drains across a neighborhood', 'Non-point source'],
      ['Soil eroding from many construction sites and farms', 'Non-point source'],
    ],
    true,
  )
  .choice(
    'Why is non-point source pollution harder to control than point source pollution?',
    [
      'It comes from many places and is spread by rain, so there is no single source to regulate or clean up',
      'It is always more toxic',
      'It only happens in the ocean',
      'It cannot be measured',
    ],
    'It comes from many places and is spread by rain, so there is no single source to regulate or clean up',
    'Controlling it takes many small actions by many people, like using less fertilizer and planting buffers.',
  )
  .multi(
    'Select ALL the ways to reduce non-point source pollution.',
    [
      'Plant trees and grass along stream banks (buffers)',
      'Use less fertilizer and never apply it before heavy rain',
      'Pick up pet waste',
      'Dump used motor oil down a storm drain',
    ],
    [
      'Plant trees and grass along stream banks (buffers)',
      'Use less fertilizer and never apply it before heavy rain',
      'Pick up pet waste',
    ],
    'Storm drains often lead straight to streams with no treatment, so nothing hazardous should go down them.',
  )
  .choice(
    'Treated wastewater is released from a plant through a pipe into a river. What kind of pollution source is the pipe?',
    ['Point source', 'Non-point source'],
    'Point source',
    'It is one identifiable pipe, so it is a point source and needs a permit.',
    { shuffle: false },
  );

// ---------- Monitoring ----------

q.multi(
  'Select ALL the ways water quality is monitored at the LOCAL level.',
  [
    'Water treatment plants test the water regularly',
    'Government agencies test streams, rivers and lakes at monitoring stations',
    'Volunteers and students test streams and survey macroinvertebrates',
    'Water suppliers publish a yearly water quality report',
    'Nobody checks the water',
  ],
  [
    'Water treatment plants test the water regularly',
    'Government agencies test streams, rivers and lakes at monitoring stations',
    'Volunteers and students test streams and survey macroinvertebrates',
    'Water suppliers publish a yearly water quality report',
  ],
  'Utilities, state and local agencies and community volunteers all gather data.',
)
  .choice(
    'Which state agency helps monitor water quality in North Carolina?',
    [
      'NC Department of Environmental Quality',
      'NC Department of Motor Vehicles',
      'NC Department of Education',
      'The NC Zoo',
    ],
    'NC Department of Environmental Quality',
    'NC DEQ monitors streams, rivers, lakes and estuaries and enforces state water rules.',
  )
  .choice(
    'Why is regular monitoring of the hydrosphere important?',
    [
      'It finds pollution early, shows trends over time and tells us whether standards are being met',
      'It makes water colder',
      'It stops all rain',
      'It is not important',
    ],
    'It finds pollution early, shows trends over time and tells us whether standards are being met',
    'Data lets people act before problems harm health or ecosystems.',
  )
  .choice(
    'What does a water utility\'s yearly water quality report (consumer confidence report) tell customers?',
    [
      'Where their water comes from and what was found when it was tested',
      'The price of bottled water',
      'The weather forecast',
      'How many fish live in the river',
    ],
    'Where their water comes from and what was found when it was tested',
    'Public water suppliers must tell customers about their water source and any contaminants.',
  )
  .choice(
    'Drinking water that is not treated or monitored can spread...',
    ['Waterborne diseases', 'Sunburn', 'Earthquakes', 'Tides'],
    'Waterborne diseases',
    'Bacteria, viruses and parasites in water cause illnesses such as cholera and giardiasis.',
  );

// ---------- Water treatment ----------

q.choice(
  'Which list shows the five steps of water treatment in order?',
  [
    'Coagulation, flocculation, sedimentation, filtration, disinfection',
    'Filtration, coagulation, disinfection, sedimentation, flocculation',
    'Disinfection, filtration, sedimentation, flocculation, coagulation',
    'Sedimentation, disinfection, coagulation, filtration, flocculation',
  ],
  'Coagulation, flocculation, sedimentation, filtration, disinfection',
  'Chemicals first clump particles together, the clumps grow and settle, filters catch what is left, and disinfectant kills germs last.',
  { shuffle: false },
)
  .classify(
    'Which water treatment step is this? {item}',
    STEPS,
    [
      ['A chemical such as alum is added so tiny particles stick together', 'Coagulation'],
      ['The water is gently stirred so the small clumps grow into larger, heavier floc', 'Flocculation'],
      ['Heavy floc sinks to the bottom of a settling basin', 'Sedimentation'],
      ['Water passes through layers of sand, gravel and charcoal', 'Filtration'],
      ['Chlorine is added to kill bacteria, viruses and parasites', 'Disinfection'],
    ],
  )
  .choice(
    'Why are chemicals (coagulants) added at the START of water treatment?',
    [
      'They make tiny suspended particles clump together so they can be removed',
      'They kill all germs',
      'They add flavor',
      'They make the water salty',
    ],
    'They make tiny suspended particles clump together so they can be removed',
    'Particles too small to settle on their own stick to the coagulant and form floc that can settle and be filtered.',
  )
  .choice(
    'Why are chemicals (such as chlorine) added at the END of water treatment?',
    [
      'To kill remaining germs and keep the water safe as it travels through pipes',
      'To make the particles clump',
      'To add mud',
      'To remove oxygen',
    ],
    'To kill remaining germs and keep the water safe as it travels through pipes',
    'Disinfectant kills bacteria and viruses and leaves a small amount behind to protect water in the pipes. Many plants also add fluoride and adjust pH.',
  )
  .choice(
    'In which step are most germs actually killed?',
    ['Disinfection', 'Coagulation', 'Sedimentation', 'Flocculation'],
    'Disinfection',
    'Earlier steps remove particles. Disinfection kills what remains.',
  )
  .choice(
    'What is the material that settles to the bottom of the basin and is removed called?',
    ['Sludge (settled floc)', 'Brine', 'Vapor', 'Plankton'],
    'Sludge (settled floc)',
    'Floc is heavier than water, so it sinks and is removed.',
  )
  .choice(
    'Which step removes the larger clumps using gravity?',
    ['Sedimentation', 'Disinfection', 'Coagulation', 'Evaporation'],
    'Sedimentation',
    'Gravity pulls the heavy floc to the bottom.',
  )
  .choice(
    'Why must water be filtered AFTER it has settled?',
    [
      'Filters catch the small particles and germs that did not settle out',
      'Filters add chemicals',
      'Settling already makes water safe to drink',
      'Filters make the water hot',
    ],
    'Filters catch the small particles and germs that did not settle out',
    'Each step removes more. Filtration catches what sedimentation missed.',
  );

// ---------- Laws ----------

q.classify(
  'Which federal law is this describing? {item}',
  ['Clean Water Act', 'Safe Drinking Water Act'],
  [
    ['Requires permits for factories and plants that discharge pollution into rivers and lakes', 'Clean Water Act'],
    ['Sets limits on contaminants allowed in tap water from public water systems', 'Safe Drinking Water Act'],
    ['Aims to make surface waters safe for fishing and swimming', 'Clean Water Act'],
    ['Requires water suppliers to test their water and report the results to customers', 'Safe Drinking Water Act'],
    ['Regulates pollutants that enter lakes, rivers and coastal waters', 'Clean Water Act'],
    ['Protects the quality of drinking water and its sources', 'Safe Drinking Water Act'],
  ],
  true,
)
  .choice(
    'What does the CLEAN WATER ACT do?',
    [
      'Regulates pollution discharged into rivers, lakes and coastal waters',
      'Sets standards only for bottled water',
      'Tells people how to take showers',
      'Bans all rain',
    ],
    'Regulates pollution discharged into rivers, lakes and coastal waters',
    'The 1972 Clean Water Act sets water quality goals for surface waters and requires permits for point sources.',
  )
  .choice(
    'What does the SAFE DRINKING WATER ACT do?',
    [
      'Sets standards for the safety of tap water from public water systems',
      'Controls pollution discharged by factories into rivers',
      'Controls fishing',
      'Pays for water bills',
    ],
    'Sets standards for the safety of tap water from public water systems',
    'The 1974 Safe Drinking Water Act sets maximum contaminant levels for tap water and requires monitoring.',
  )
  .choice(
    'Which federal agency enforces these two water laws?',
    [
      'U.S. Environmental Protection Agency (EPA)',
      'NASA',
      'The Department of Transportation',
      'The U.S. Postal Service',
    ],
    'U.S. Environmental Protection Agency (EPA)',
    'The EPA sets the standards and works with states such as North Carolina to enforce them.',
  )
  .choice(
    'Which law protects the lake that a town uses as its water SOURCE from being polluted by a factory pipe?',
    ['Clean Water Act', 'Safe Drinking Water Act'],
    'Clean Water Act',
    'The Clean Water Act regulates what factories may discharge into surface water. The Safe Drinking Water Act then sets standards for the water that comes out of the tap.',
    { shuffle: false },
  )
  .trueFalse(
    'The Safe Drinking Water Act sets standards for private household wells.',
    false,
    'It applies to public water systems. Private well owners are responsible for testing their own water.',
  );

// ---------- Stewardship and argument from evidence ----------

q.choice(
  'What is water stewardship?',
  [
    'Taking responsibility to use, protect and manage water wisely for people and the environment',
    'Owning all the water in a town',
    'Selling bottled water',
    'Building dams',
  ],
  'Taking responsibility to use, protect and manage water wisely for people and the environment',
  'Stewardship means conserving water, keeping it clean, and supporting monitoring and laws that protect it.',
)
  .multi(
    'Select ALL the actions that show good water stewardship.',
    [
      'Fixing leaky faucets',
      'Collecting rainwater in a rain barrel',
      'Taking old paint and motor oil to a hazardous waste site',
      'Planting trees along a stream',
      'Pouring paint down a storm drain',
      'Fertilizing the lawn right before a big storm',
    ],
    [
      'Fixing leaky faucets',
      'Collecting rainwater in a rain barrel',
      'Taking old paint and motor oil to a hazardous waste site',
      'Planting trees along a stream',
    ],
    'Good stewardship saves water and keeps pollutants out of the hydrosphere.',
  )
  .classify(
    'In an argument from evidence, what is this statement? {item}',
    ['Claim', 'Evidence', 'Reasoning'],
    [
      ['The fertilizer runoff from the new farm is polluting Mill Creek.', 'Claim'],
      ['Nitrate in Mill Creek rose from 2 mg/L to 15 mg/L after the farm opened.', 'Evidence'],
      ['Nitrates feed algae, and when algae die, decomposition lowers dissolved oxygen.', 'Reasoning'],
      ['The town should upgrade its water treatment plant.', 'Claim'],
      ['The plant\'s filtered water had a turbidity of 2 NTU, above the limit.', 'Evidence'],
      ['High turbidity can hide germs, so water that fails the test may not be safe to drink.', 'Reasoning'],
    ],
    true,
  )
  .choice(
    'A claim says "Upstream construction is harming Pine Creek." Which is the BEST evidence?',
    [
      'Turbidity was 5 NTU before construction and 80 NTU during, and mayfly counts dropped',
      'Construction is loud',
      'The creek is pretty',
      'Some people like construction',
    ],
    'Turbidity was 5 NTU before construction and 80 NTU during, and mayfly counts dropped',
    'Evidence should be measurable data that connects the cause to the effect.',
  )
  .multi(
    'Good health for humans and the environment requires which of the following? Select ALL.',
    [
      'Monitoring the hydrosphere',
      'Water quality standards and laws',
      'Water treatment',
      'Stewardship by individuals and communities',
      'Ignoring pollution',
    ],
    ['Monitoring the hydrosphere', 'Water quality standards and laws', 'Water treatment', 'Stewardship by individuals and communities'],
    'Monitoring finds problems, standards set limits, treatment cleans drinking water, and stewardship prevents pollution in the first place.',
  )
  .choice(
    'Which is the BEST reason to protect a watershed in order to have safe drinking water?',
    [
      'Everything that happens on the land drains to the water source, so clean land means cleaner water and cheaper treatment',
      'Watersheds are only for animals',
      'Protecting land has no effect on water',
      'Treatment plants do not need clean source water',
    ],
    'Everything that happens on the land drains to the water source, so clean land means cleaner water and cheaper treatment',
    'Preventing pollution at the source is easier and cheaper than cleaning it out later.',
  );

export const waterStewardship: Topic = {
  meta: {
    id: 'water-stewardship',
    code: 'ESS.8.3.2',
    title: 'Protecting Water: Footprints, Treatment and Laws',
    summary: 'Water footprints, point and non-point pollution, monitoring, water treatment, federal laws and stewardship.',
  },
  lesson: {
    slides: [
      {
        title: 'Your water footprint',
        points: [
          'A **water footprint** is all the fresh water used to make the goods and services we use. It includes **direct** use at home and **indirect (virtual) water** hidden in food and products.',
          'Its **three categories** are **blue** (surface and groundwater), **green** (rain stored in soil and used by plants) and **grey** (fresh water needed to dilute pollution).',
          'Most of a footprint is virtual water. Beef, for example, takes far more water than vegetables.',
        ],
        visual: {
          type: 'cards',
          cards: [
            { title: 'Blue water', text: 'Water taken from rivers, lakes and aquifers.' },
            { title: 'Green water', text: 'Rainwater stored in soil and used by plants.' },
            { title: 'Grey water', text: 'Fresh water needed to dilute pollution to safe levels.' },
          ],
        },
        tip: 'Blue = in the rivers and aquifers. Green = in the plants. Grey = needed to dilute pollution.',
      },
      {
        title: 'Point vs non-point source pollution',
        points: [
          '**Point source:** one identifiable place, like a factory pipe or a sewage treatment plant outfall.',
          '**Non-point source:** many scattered places, carried by **runoff**, like fertilizer, road and parking-lot runoff and pet waste.',
          'Non-point pollution is **harder to control** because there is no single pipe to regulate.',
        ],
        visual: { type: 'sources' },
        visuals: [{
          type: 'table',
          headers: ['', 'Point source', 'Non-point source'],
          rows: [
            ['Origin', 'Single, identifiable', 'Many, scattered'],
            ['Examples', 'Factory pipe, sewage plant outfall, leaking tank', 'Fertilizer runoff, parking-lot runoff, eroded soil, pet waste'],
            ['Control', 'Permits and limits', 'Everyone changing habits; buffers, less fertilizer'],
          ],
        }],
        tip: 'Point = you can point at it.',
      },
      {
        title: 'Monitoring and the laws that protect water',
        points: [
          'Water is monitored locally by **treatment plants**, **state and local agencies** (like NC DEQ) and **volunteers** testing streams. Suppliers publish a yearly water quality report.',
          'The **Clean Water Act** protects **surface waters** (rivers, lakes, coasts) by regulating pollution discharges.',
          'The **Safe Drinking Water Act** sets standards for **tap water** from public water systems. The **EPA** enforces both with the states.',
        ],
        visual: {
          type: 'table',
          headers: ['Law', 'Protects', 'What it does'],
          rows: [
            ['Clean Water Act (1972)', 'Rivers, lakes, coastal waters', 'Regulates pollutant discharges; requires permits; goal of fishable, swimmable water'],
            ['Safe Drinking Water Act (1974)', 'Tap water from public systems', 'Sets limits on contaminants; requires testing and reporting'],
          ],
        },
        tip: 'Clean Water = the Clean source (rivers). Safe Drinking = Safe at the tap.',
      },
      {
        title: 'Water treatment: five steps',
        points: [
          'The five steps in order are **coagulation, flocculation, sedimentation, filtration, disinfection**.',
          'Chemicals are added **first** so tiny particles clump together, and **last** (chlorine) to kill germs and protect water in the pipes.',
        ],
        visual: { type: 'treatment' },
        visuals: [{
          type: 'table',
          headers: ['Step', 'What happens'],
          rows: [
            ['1. Coagulation', 'A coagulant (like alum) is added. Tiny particles stick together.'],
            ['2. Flocculation', 'Gentle mixing grows the clumps into heavy floc.'],
            ['3. Sedimentation', 'Floc settles to the bottom of a basin as sludge.'],
            ['4. Filtration', 'Water passes through sand, gravel and charcoal.'],
            ['5. Disinfection', 'Chlorine or another disinfectant kills remaining germs.'],
          ],
        }],
        tip: 'Clean Floors Slowly For Dad: Coagulation, Flocculation, Sedimentation, Filtration, Disinfection.',
      },
      {
        title: 'Stewardship and arguing from evidence',
        points: [
          '**Stewardship** means using and protecting water responsibly: fix leaks, shorten showers, use rain barrels, keep hazardous waste out of storm drains, plant stream buffers and reduce fertilizer.',
          'A strong argument has a **claim**, **evidence** (measured data) and **reasoning** that connects them.',
          'Good health for people and ecosystems requires **monitoring**, **standards**, **treatment** and **stewardship**.',
        ],
        visual: {
          type: 'cards',
          cards: [
            { title: 'Claim', text: 'The farm\'s runoff is polluting Mill Creek.' },
            { title: 'Evidence', text: 'Nitrate rose from 2 to 15 mg/L after the farm opened.' },
            { title: 'Reasoning', text: 'Nitrates feed algae. Decay lowers dissolved oxygen.' },
          ],
        },
        tip: 'Claim says it. Evidence shows it. Reasoning explains why.',
      },
    ],
  },
  questions: q.questions,
};
