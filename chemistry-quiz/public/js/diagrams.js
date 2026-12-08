import { h, svg } from './dom.js';
import { INK, W, arrowDefs, chips, info, label, panel, scene } from './hydro.js';

/** Shows one item at a time: `on` items are bright, the rest are dimmed (or hidden for overlays). */
function highlighter(groups) {
  return (index) => groups.forEach((g, k) => g.classList.toggle('on', k === index));
}

function selector(names, groups, texts, build) {
  const status = info();
  let bar;
  const mark = highlighter(groups);
  const select = (i) => {
    mark(i);
    status.replaceChildren(h('strong', {}, `${names[i]}: `), texts[i]);
    bar.draw(i);
  };
  bar = chips(names, 0, select);
  const el = build(bar.el, status);
  select(0);
  return el;
}

const part = (...children) => svg('g', { class: 'hy-part' }, ...children);
const overlay = (...children) => svg('g', { class: 'hy-show' }, ...children);

// ---------- where Earth's water is ----------

function waterShare() {
  const x0 = 40;
  const full = 480;
  const salt = (full * 97) / 100;
  const ice = (full * 69) / 100;
  const ground = (full * 30) / 100;
  const groups = [
    part(
      svg('rect', { x: x0, y: 50, width: salt, height: 40, fill: '#2f6fb5', stroke: INK, 'stroke-width': 2 }),
      label(x0 + salt / 2, 76, 'Salt water  ~97%', { 'text-anchor': 'middle', 'font-size': 15 }),
    ),
    part(
      svg('rect', { x: x0, y: 190, width: ice, height: 40, fill: '#dff1ff', stroke: INK, 'stroke-width': 2 }),
      label(x0 + ice / 2, 216, 'Glaciers + ice caps  ~69%', { 'text-anchor': 'middle', 'font-size': 14 }),
    ),
    part(
      svg('rect', { x: x0 + ice, y: 190, width: ground, height: 40, fill: '#5fa8e8', stroke: INK, 'stroke-width': 2 }),
      label(x0 + ice + ground / 2, 216, 'Groundwater ~30%', { 'text-anchor': 'middle', 'font-size': 13 }),
    ),
    part(
      svg('rect', { x: x0 + ice + ground, y: 190, width: full - ice - ground, height: 40, fill: '#1d4f8f', stroke: INK, 'stroke-width': 2 }),
      svg('line', { x1: 517, y1: 230, x2: 517, y2: 246, stroke: INK, 'stroke-width': 2 }),
      label(520, 262, 'Lakes, rivers, soil, air ~1%', { 'text-anchor': 'end', 'font-size': 13 }),
    ),
  ];
  return selector(
    ['Salt water', 'Ice', 'Groundwater', 'Easy to reach'],
    groups,
    [
      'About 97% of all water is salty. People cannot drink it or water crops with it.',
      'Glaciers and ice caps hold about two-thirds of the fresh water. It is frozen and far from where people live.',
      'Groundwater holds nearly all the liquid fresh water. We reach it with wells.',
      'Lakes, rivers, soil moisture and the air hold only about 1% of the fresh water. Less than 1% of all water is easy for people to use.',
    ],
    (bar, status) =>
      panel(
        'Bar showing that about 97 percent of Earth\'s water is salt water, then a zoomed bar splitting the 3 percent fresh water into ice, groundwater and surface water',
        scene(
          275,
          svg('rect', { width: W, height: 275, fill: '#fff' }),
          label(x0, 40, 'All of Earth\'s water', { 'text-anchor': 'start' }),
          label(520, 40, 'Fresh ~3%', { 'text-anchor': 'end' }),
          svg('rect', { x: x0 + salt, y: 50, width: full - salt, height: 40, fill: '#9be0ea', stroke: INK, 'stroke-width': 2 }),
          svg('polygon', { points: `${x0 + salt},90 ${x0 + full},90 ${x0 + full},190 ${x0},190`, fill: '#9be0ea', opacity: 0.35 }),
          label(x0, 176, 'Fresh water only, zoomed in', { 'text-anchor': 'start' }),
          ...groups,
        ),
        bar,
        status,
      ),
  );
}

// ---------- watershed, river basin, estuary ----------

function watershed() {
  const basin = '60,40 200,20 360,30 500,60 470,200 330,250 230,250 110,230 50,150';
  const watershedA = '60,40 200,20 250,170 110,230 50,150';
  const stream = (d, width = 4) => svg('path', { d, fill: 'none', stroke: '#2f6fb5', 'stroke-width': width, 'stroke-linecap': 'round' });
  const groups = [
    overlay(svg('polygon', { points: watershedA, fill: '#f6c744', opacity: 0.6, stroke: INK, 'stroke-width': 2 }), label(130, 120, 'One watershed', { 'text-anchor': 'middle' })),
    overlay(svg('polygon', { points: basin, fill: '#7040c4', opacity: 0.14, stroke: '#7040c4', 'stroke-width': 3 }), label(350, 120, 'River basin', { 'text-anchor': 'middle', 'font-size': 16 })),
    overlay(svg('polygon', { points: basin, fill: 'none', stroke: '#b82c45', 'stroke-width': 5, 'stroke-dasharray': '10 6' }), label(480, 40, 'Divide (high ground)', { 'text-anchor': 'end' })),
    overlay(svg('ellipse', { cx: 268, cy: 268, rx: 52, ry: 20, fill: 'none', stroke: '#f6c744', 'stroke-width': 5 }), label(380, 268, 'Estuary', { 'text-anchor': 'start', 'font-size': 15 })),
  ];
  return selector(
    ['Watershed', 'River basin', 'Divide', 'Estuary'],
    groups,
    [
      'A watershed is all the land that drains to one body of water, such as one creek. It can be any size.',
      'A river basin is the whole area drained by a major river and all of its tributaries. It is made up of many smaller watersheds. Pollution upstream flows downstream.',
      'High ground called a divide separates one watershed from the next. Rain on one side flows one way and rain on the other side flows the other way.',
      'Where the river meets the ocean, fresh and salt water mix (brackish water). Estuaries are nurseries for young animals, filter pollution and buffer storms. North Carolina has the Albemarle-Pamlico estuary system.',
    ],
    (bar, status) =>
      panel(
        'Map of a river basin with two tributaries that join one river, a ridge around the edge, and an estuary where the river meets the ocean',
        scene(
          310,
          svg('defs', {}, svg('linearGradient', { id: 'hy-est', x1: 0, y1: 0, x2: 0, y2: 1 }, svg('stop', { offset: '0%', 'stop-color': '#7fb6e6' }), svg('stop', { offset: '100%', 'stop-color': '#2f6fb5' }))),
          svg('rect', { width: W, height: 310, fill: '#d9edc9' }),
          svg('rect', { x: 0, y: 270, width: W, height: 40, fill: '#2f6fb5' }),
          svg('polygon', { points: basin, fill: '#bfe0a4', stroke: '#6f9a55', 'stroke-width': 2 }),
          svg('polyline', { points: '200,20 250,170 110,230', fill: 'none', stroke: '#6f9a55', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
          svg('polyline', { points: '250,170 330,250', fill: 'none', stroke: '#6f9a55', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
          stream('M90,90 C130,110 180,150 255,172'),
          stream('M120,185 C160,175 210,172 255,172'),
          stream('M440,100 C400,130 330,150 255,172'),
          stream('M410,200 C360,190 300,180 255,172'),
          stream('M255,172 C264,200 258,235 268,266', 9),
          svg('ellipse', { cx: 268, cy: 268, rx: 46, ry: 17, fill: 'url(#hy-est)' }),
          label(88, 80, 'Tributary', { 'text-anchor': 'middle', 'font-size': 11 }),
          label(300, 218, 'River', { 'text-anchor': 'start', 'font-size': 12 }),
          label(500, 296, 'Ocean', { 'text-anchor': 'end', 'font-size': 13 }),
          ...groups,
        ),
        bar,
        status,
      ),
  );
}

// ---------- ocean carbon sink, marine snow, hydrothermal vents ----------

function carbonSink() {
  const surface = 70;
  const floor = 290;
  const dots = (n, seed, x1, x2, y1, y2, extra) =>
    Array.from({ length: n }, (_, k) => {
      const a = Math.abs(Math.sin(seed + k * 12.9898) * 43758.5453) % 1;
      const b = Math.abs(Math.sin(seed + k * 78.233) * 12345.6789) % 1;
      return svg('circle', { cx: x1 + a * (x2 - x1), cy: y1 + b * (y2 - y1), ...extra });
    });
  const arrow = 'hy-arrow-carbon';
  const groups = [
    part(
      ...[110, 200, 290].flatMap((x) => [label(x, 22, 'CO₂', { 'text-anchor': 'middle' }), svg('path', { d: `M${x},30 V${surface + 18}`, stroke: INK, 'stroke-width': 3, 'marker-end': `url(#${arrow})` })]),
      ...dots(12, 3, 60, 500, 90, 118, { r: 4, fill: '#7fdc8a' }),
      label(60, 140, 'Phytoplankton use CO₂', { 'text-anchor': 'start' }),
      svg('path', { d: 'M520,100 V240', stroke: '#9be0ea', 'stroke-width': 6, 'stroke-linecap': 'round', 'marker-end': `url(#${arrow}-light)` }),
      label(508, 176, 'Cold water sinks', { 'text-anchor': 'end' }),
      label(508, 192, 'with carbon', { 'text-anchor': 'end' }),
    ),
    part(
      ...dots(26, 11, 200, 430, 130, 270, { r: 3, fill: '#fff' }),
      svg('path', { d: 'M315,140 V262', stroke: '#fff', 'stroke-width': 4, 'marker-end': `url(#${arrow}-light)`, 'stroke-dasharray': '2 8', 'stroke-linecap': 'round' }),
      label(318, 224, 'Marine snow', { 'text-anchor': 'start' }),
    ),
    part(
      svg('polygon', { points: '70,290 92,248 114,290', fill: '#4a3a30' }),
      svg('path', { d: 'M92,248 q-8,-14 0,-26 q8,-12 0,-24', fill: 'none', stroke: '#ff9f6b', 'stroke-width': 4 }),
      ...[132, 144, 156].map((x) => svg('g', {}, svg('line', { x1: x, y1: floor, x2: x, y2: floor - 26, stroke: '#fff', 'stroke-width': 5 }), svg('line', { x1: x, y1: floor - 20, x2: x, y2: floor - 28, stroke: '#e5484d', 'stroke-width': 5 }))),
      ...dots(6, 5, 160, 200, 268, 284, { r: 3, fill: '#7fdc8a' }),
      label(60, 190, 'Hydrothermal vent', { 'text-anchor': 'start' }),
      label(60, 206, 'Bacteria use vent chemicals', { 'text-anchor': 'start', 'font-size': 11 }),
    ),
  ];
  return selector(
    ['Carbon sink', 'Marine snow', 'Hydrothermal vent'],
    groups,
    [
      'The ocean absorbs about a quarter to a third of the CO₂ people release. Phytoplankton use it, and sinking cold water carries carbon to the deep. Extra CO₂ also makes the ocean more acidic.',
      'Dead plankton and waste sink as marine snow. It feeds deep-sea animals and moves carbon from the surface down to the deep ocean.',
      'Vents release hot, chemical-rich water from the sea floor. Bacteria make food from the chemicals (chemosynthesis), so tube worms, clams and crabs can live with no sunlight.',
    ],
    (bar, status) =>
      panel(
        'Ocean column showing carbon dioxide entering the surface, marine snow sinking, and a hydrothermal vent on the sea floor',
        scene(
          320,
          arrowDefs(arrow, INK, 3),
          arrowDefs(`${arrow}-light`, '#fff', 3),
          svg('defs', {}, svg('linearGradient', { id: 'hy-carbon', x1: 0, y1: 0, x2: 0, y2: 1 }, svg('stop', { offset: '0%', 'stop-color': '#58b4f0' }), svg('stop', { offset: '100%', 'stop-color': '#0b1f3d' }))),
          svg('rect', { width: W, height: surface, fill: '#e8f4fd' }),
          svg('rect', { y: surface, width: W, height: floor - surface, fill: 'url(#hy-carbon)' }),
          svg('rect', { y: floor, width: W, height: 30, fill: '#6b4a3a' }),
          ...groups,
        ),
        bar,
        status,
      ),
  );
}

// ---------- the six water quality tests ----------

function sixTests() {
  const tests = [
    { lines: ['Temperature'], text: 'How warm the water is. Warm water holds less oxygen. Healthy sign: cool water.', icon: (cx) => [svg('rect', { x: cx - 5, y: 36, width: 10, height: 56, rx: 5, fill: '#fff', stroke: INK, 'stroke-width': 2 }), svg('circle', { cx, cy: 100, r: 11, fill: '#e5484d', stroke: INK, 'stroke-width': 2 }), svg('rect', { x: cx - 3, y: 58, width: 6, height: 36, fill: '#e5484d' })] },
    { lines: ['Dissolved', 'oxygen'], text: 'Oxygen gas mixed into the water that fish and other animals breathe. Healthy sign: high, about 5 mg/L or more for most fish.', icon: (cx) => [svg('circle', { cx: cx - 8, cy: 80, r: 16, fill: '#cfeaff', stroke: '#2f7de1', 'stroke-width': 2 }), svg('circle', { cx: cx + 12, cy: 56, r: 11, fill: '#cfeaff', stroke: '#2f7de1', 'stroke-width': 2 }), svg('circle', { cx: cx + 10, cy: 96, r: 8, fill: '#cfeaff', stroke: '#2f7de1', 'stroke-width': 2 }), label(cx - 8, 85, 'O₂', { 'text-anchor': 'middle', 'font-size': 11 })] },
    { lines: ['pH'], text: 'How acidic or basic the water is, from 0 to 14. Healthy sign: about 6.5 to 8.5.', icon: (cx) => ['#e5484d', '#f6c744', '#5fbf6a', '#3a7be0', '#8f3aa8'].map((c, k) => svg('rect', { x: cx - 25 + k * 10, y: 44, width: 10, height: 58, fill: c })) },
    { lines: ['Nitrates'], text: 'A plant nutrient from fertilizer, sewage and animal waste. Too much causes algal blooms. Healthy sign: low.', icon: (cx) => [svg('rect', { x: cx - 13, y: 40, width: 26, height: 62, rx: 7, fill: '#fff', stroke: INK, 'stroke-width': 2 }), svg('rect', { x: cx - 11, y: 66, width: 22, height: 34, rx: 5, fill: '#f2b01e' }), label(cx, 58, 'NO₃⁻', { 'text-anchor': 'middle', 'font-size': 10 })] },
    { lines: ['Phosphates'], text: 'Another plant nutrient, from fertilizer, sewage, animal waste and detergents. Too much causes algal blooms. Healthy sign: low.', icon: (cx) => [svg('rect', { x: cx - 13, y: 40, width: 26, height: 62, rx: 7, fill: '#fff', stroke: INK, 'stroke-width': 2 }), svg('rect', { x: cx - 11, y: 66, width: 22, height: 34, rx: 5, fill: '#3aa876' }), label(cx, 58, 'PO₄³⁻', { 'text-anchor': 'middle', 'font-size': 10 })] },
    { lines: ['Turbidity'], text: 'How cloudy the water is from suspended particles. It blocks sunlight. Healthy sign: low (clear water).', icon: (cx) => [svg('line', { x1: cx, y1: 34, x2: cx, y2: 62, stroke: INK, 'stroke-width': 2 }), svg('circle', { cx, cy: 82, r: 22, fill: '#fff', stroke: INK, 'stroke-width': 2 }), svg('path', { d: `M${cx},60 V104 M${cx - 22},82 H${cx + 22}`, stroke: INK, 'stroke-width': 1 }), svg('path', { d: `M${cx},82 V60 A22,22 0 0 0 ${cx - 22},82 Z`, fill: INK }), svg('path', { d: `M${cx},82 V104 A22,22 0 0 0 ${cx + 22},82 Z`, fill: INK })] },
    { lines: ['Bio-', 'indicators'], text: 'Living things such as mayflies (sensitive) and midge larvae (tolerant) show the water\'s long-term health. Healthy sign: many kinds, including pollution-sensitive ones.', icon: (cx) => [svg('path', { d: `M${cx - 22},74 L${cx + 14},74`, stroke: '#8a6a3a', 'stroke-width': 12, 'stroke-linecap': 'round' }), svg('circle', { cx: cx - 26, cy: 74, r: 8, fill: '#8a6a3a' }), ...[-10, 0, 10].map((dy) => svg('line', { x1: cx + 14, y1: 74, x2: cx + 32, y2: 74 + dy, stroke: '#8a6a3a', 'stroke-width': 2 })), ...[-14, -4, 6].map((dx) => svg('line', { x1: cx + dx, y1: 80, x2: cx + dx - 5, y2: 94, stroke: '#8a6a3a', 'stroke-width': 2 }))] },
  ];
  const tileW = 76;
  const cx = (i) => 8 + i * 79 + tileW / 2;
  const tiles = tests.map((t, i) =>
    svg(
      'g',
      { class: 'hy-part hy-tile' },
      svg('rect', { x: cx(i) - tileW / 2, y: 12, width: tileW, height: 150, rx: 8, fill: '#fff', stroke: '#9bb3c7', 'stroke-width': 2 }),
      ...t.icon(cx(i)),
      ...t.lines.map((line, k) => label(cx(i), (t.lines.length === 1 ? 142 : 132) + k * 14, line, { 'text-anchor': 'middle', 'font-size': 11 })),
    ),
  );
  const el = selector(
    ['Temperature', 'Dissolved oxygen', 'pH', 'Nitrates', 'Phosphates', 'Turbidity', 'Bio-indicators'],
    tiles,
    tests.map((t) => t.text),
    (bar, status) => panel('Seven tiles showing the tools for temperature, dissolved oxygen, pH, nitrates, phosphates, turbidity and bio-indicators', scene(176, svg('rect', { width: W, height: 176, fill: '#e8f4fd' }), ...tiles), bar, status),
  );
  tiles.forEach((tile, i) => tile.addEventListener('click', () => el.querySelectorAll('.chip')[i].click()));
  return el;
}

// ---------- turbidity ----------

function turbidity() {
  const range = h('input', { type: 'range', min: 0, max: 100, value: 10, class: 'hy-range', 'aria-label': 'Turbidity from clear to muddy' });
  const out = h('b', {});
  const status = info();
  const view = svg('svg', { viewBox: `0 0 ${W} 280` });
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

  function draw() {
    const t = Number(range.value) / 100;
    const water = `rgb(${mix([143, 211, 244], [164, 126, 86], t).join(',')})`;
    const top = 50;
    const bottom = 240;
    const metres = 0.2 + 2.6 * (1 - t);
    const diskY = top + (metres / 3) * (bottom - top);
    const ntu = Math.round(2 + t * 148);
    out.textContent = `about ${ntu} NTU`;
    view.replaceChildren(
      svg('rect', { width: W, height: 280, fill: '#e8f4fd' }),
      svg('rect', { x: 60, y: top, width: 440, height: bottom - top, fill: water, stroke: INK, 'stroke-width': 2 }),
      svg('rect', { x: 60, y: bottom, width: 440, height: 22, fill: '#8a6a4a' }),
      svg('circle', { cx: 90, cy: 24, r: 14, fill: '#f6c744' }),
      ...[120, 190, 360, 430].map((x) => svg('line', { x1: x, y1: top, x2: x, y2: diskY, stroke: '#f6c744', 'stroke-width': 3, opacity: 0.6, 'stroke-dasharray': '6 5' })),
      ...[100, 150, 400, 450].map((x) => svg('g', { opacity: Math.max(0.15, 1 - t * 0.9) }, svg('path', { d: `M${x},${bottom} q-6,-30 0,-44 M${x + 8},${bottom} q8,-24 2,-36`, stroke: '#3aa876', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }))),
      svg('line', { x1: 280, y1: 10, x2: 280, y2: diskY - 18, stroke: INK, 'stroke-width': 2 }),
      svg('circle', { cx: 280, cy: diskY, r: 18, fill: '#fff', stroke: INK, 'stroke-width': 2 }),
      svg('path', { d: `M280,${diskY} V${diskY - 18} A18,18 0 0 0 262,${diskY} Z`, fill: INK }),
      svg('path', { d: `M280,${diskY} V${diskY + 18} A18,18 0 0 0 298,${diskY} Z`, fill: INK }),
      label(310, diskY + 5, `Disk disappears at ${metres.toFixed(1)} m`, { 'text-anchor': 'start' }),
      label(60, 270, 'Water plants', { 'text-anchor': 'start', 'font-size': 11 }),
    );
    const note = t < 0.25 ? 'Clear water: sunlight reaches the plants at the bottom, so they keep photosynthesizing and making oxygen.' : t < 0.6 ? 'Cloudy water: less light reaches the plants, and the particles start to warm the water.' : 'Very turbid water: little light reaches the bottom, so plants make less oxygen. Particles also warm the water and can clog fish gills.';
    status.replaceChildren(h('strong', {}, `${t < 0.25 ? 'Low' : t < 0.6 ? 'Medium' : 'High'} turbidity. `), note, ' Erosion, storms, construction and algae raise turbidity.');
  }
  range.addEventListener('input', draw);
  draw();
  return panel('Pond with a Secchi disk that disappears at a shallower depth as the water gets cloudier', view, h('label', { class: 'hy-slider' }, h('span', {}, 'Turbidity'), range, out), status);
}

// ---------- bio-indicators ----------

function bugs() {
  const brown = '#8a6a3a';
  const legs = (xs, len, color, width = 2) => xs.flatMap((x) => [svg('line', { x1: x, y1: 5, x2: x - 6, y2: 5 + len, stroke: color, 'stroke-width': width }), svg('line', { x1: x, y1: -5, x2: x - 6, y2: -5 - len, stroke: color, 'stroke-width': width })]);
  const draw = {
    mayfly: () => [...legs([-34, -24, -14], 14, brown), svg('path', { d: 'M-40,0 L20,0', stroke: brown, 'stroke-width': 12, 'stroke-linecap': 'round' }), svg('circle', { cx: -46, cy: 0, r: 9, fill: brown }), ...[-12, 0, 12].map((dy) => svg('line', { x1: 20, y1: 0, x2: 50, y2: dy, stroke: brown, 'stroke-width': 2 })), ...[0, 8, 16].map((x) => svg('ellipse', { cx: x, cy: 9, rx: 4, ry: 3, fill: '#c9b88a' }))],
    stonefly: () => [...legs([-34, -22, -10], 15, '#5a4a2a', 3), svg('path', { d: 'M-40,0 L24,0', stroke: '#6b5a3a', 'stroke-width': 14, 'stroke-linecap': 'round' }), svg('circle', { cx: -46, cy: 0, r: 9, fill: '#6b5a3a' }), svg('line', { x1: -52, y1: -4, x2: -68, y2: -14, stroke: '#5a4a2a', 'stroke-width': 2 }), svg('line', { x1: -52, y1: 4, x2: -68, y2: 14, stroke: '#5a4a2a', 'stroke-width': 2 }), svg('line', { x1: 24, y1: 0, x2: 54, y2: -9, stroke: '#5a4a2a', 'stroke-width': 2 }), svg('line', { x1: 24, y1: 0, x2: 54, y2: 9, stroke: '#5a4a2a', 'stroke-width': 2 })],
    caddis: () => [svg('rect', { x: -30, y: -13, width: 64, height: 26, rx: 12, fill: '#b99a70', stroke: '#8d7550', 'stroke-width': 2 }), ...[-16, -2, 12, 24].map((x, k) => svg('circle', { cx: x, cy: k % 2 ? 4 : -4, r: 4, fill: '#8d7550' })), svg('circle', { cx: -40, cy: 0, r: 8, fill: '#4a3a2a' }), ...[-6, 4].map((dy) => svg('line', { x1: -34, y1: dy, x2: -50, y2: dy * 3, stroke: '#4a3a2a', 'stroke-width': 2 }))],
    midge: () => [svg('path', { d: 'M-34,0 q9,-13 17,0 t17,0 t17,0 t17,0', fill: 'none', stroke: '#c0392b', 'stroke-width': 6, 'stroke-linecap': 'round' }), svg('circle', { cx: -36, cy: 0, r: 6, fill: '#7a2a1f' })],
    worm: () => [svg('path', { d: 'M-48,0 q8,-14 16,0 t16,0 t16,0 t16,0 t16,0', fill: 'none', stroke: '#c98d8d', 'stroke-width': 6, 'stroke-linecap': 'round' })],
    leech: () => [svg('ellipse', { rx: 40, ry: 10, fill: '#4a3d2a' }), ...[-24, -8, 8, 24].map((x) => svg('line', { x1: x, y1: -8, x2: x, y2: 8, stroke: '#8a7a55', 'stroke-width': 2 })), svg('circle', { cx: -42, cy: 0, r: 5, fill: '#2a2318' }), svg('circle', { cx: 42, cy: 0, r: 6, fill: '#2a2318' })],
  };
  const bug = (kind, x, y, name) => svg('g', {}, svg('g', { transform: `translate(${x},${y})` }, ...draw[kind]()), label(x, y + 48, name, { 'text-anchor': 'middle', 'font-size': 12 }));
  const sensitive = part(
    svg('rect', { x: 10, y: 8, width: 540, height: 124, rx: 10, fill: '#e4f4ed', stroke: '#3aa876', 'stroke-width': 2 }),
    label(24, 28, 'Pollution-sensitive: clean, high-oxygen water', { 'text-anchor': 'start' }),
    bug('mayfly', 95, 78, 'Mayfly nymph'),
    bug('stonefly', 285, 78, 'Stonefly nymph'),
    bug('caddis', 465, 78, 'Caddisfly larva'),
  );
  const tolerant = part(
    svg('rect', { x: 10, y: 146, width: 540, height: 124, rx: 10, fill: '#fce8ed', stroke: '#b82c45', 'stroke-width': 2 }),
    label(24, 166, 'Pollution-tolerant: can live in polluted, low-oxygen water', { 'text-anchor': 'start' }),
    bug('midge', 95, 216, 'Midge larva'),
    bug('worm', 285, 216, 'Aquatic worm'),
    bug('leech', 465, 216, 'Leech'),
  );
  return selector(
    ['Sensitive', 'Tolerant'],
    [sensitive, tolerant],
    [
      'Mayfly, stonefly and caddisfly larvae need clean, cool, oxygen-rich water. Finding many of them is a sign of good water quality.',
      'Midge larvae, aquatic worms and leeches can survive low oxygen and pollution. If these are the only animals you find, the water quality is poor.',
    ],
    (bar, status) => panel('Six stream animals sorted into pollution-sensitive and pollution-tolerant groups', scene(280, svg('rect', { width: W, height: 280, fill: '#fff' }), sensitive, tolerant), bar, status),
  );
}

// ---------- water footprint ----------

function footprint() {
  const colors = { blue: '#2f7de1', green: '#3aa876', grey: '#8d8d9a' };
  const modes = [
    { name: 'Blue water', key: 'blue', text: 'Water taken from rivers, lakes and aquifers, such as irrigation pumped to a field or river water used in a factory.' },
    { name: 'Green water', key: 'green', text: 'Rain that soaks into the soil and is used by growing plants. Rain-fed crops use mostly green water.' },
    { name: 'Grey water', key: 'grey', text: 'The fresh water needed to dilute pollution (like fertilizer runoff or wastewater) until it is safe.' },
    { name: 'Hidden (virtual) water', key: 'virtual', text: 'Most of our water footprint is virtual water hidden in the things we eat and buy. These numbers are rough estimates and vary by source.' },
  ];
  const view = svg('svg', { viewBox: `0 0 ${W} 290` });
  const status = info();
  const drop = (x, y, color) => svg('path', { d: `M${x},${y} q-12,16 0,26 q12,-10 0,-26`, fill: color });
  const items = [['Sheet of paper', 3], ['Apple', 30], ['Hamburger', 660], ['Cotton T-shirt', 700], ['Jeans', 1800]];

  function scene3(key) {
    const dim = (k) => (key === k ? 1 : 0.3);
    return [
      svg('rect', { width: W, height: 290, fill: '#e8f4fd' }),
      svg('rect', { y: 205, width: W, height: 85, fill: '#b98c5a' }),
      svg('rect', { y: 195, width: W, height: 12, fill: '#a5c96a' }),
      ...[260, 295, 330, 365].map((x) => svg('g', {}, svg('line', { x1: x, y1: 197, x2: x, y2: 168, stroke: '#4f9a54', 'stroke-width': 4 }), svg('ellipse', { cx: x - 9, cy: 180, rx: 9, ry: 4, fill: '#4f9a54', transform: `rotate(-30 ${x - 9} 180)` }), svg('ellipse', { cx: x + 9, cy: 172, rx: 9, ry: 4, fill: '#4f9a54', transform: `rotate(30 ${x + 9} 172)` }))),
      svg('g', { opacity: dim('green') },
        svg('g', { fill: '#fff', stroke: '#9bb3c7' }, svg('ellipse', { cx: 310, cy: 40, rx: 50, ry: 18 }), svg('ellipse', { cx: 282, cy: 48, rx: 26, ry: 14 })),
        ...[270, 295, 320, 345].map((x) => svg('line', { x1: x, y1: 68, x2: x - 4, y2: 150, stroke: colors.green, 'stroke-width': 3, 'stroke-dasharray': '6 6', 'stroke-linecap': 'round' })),
        svg('path', { d: 'M310,205 v30', stroke: colors.green, 'stroke-width': 4 }), drop(310, 232, colors.green),
        label(310, 280, 'Rain stored in soil', { 'text-anchor': 'middle' })),
      svg('g', { opacity: dim('blue') },
        svg('rect', { x: 0, y: 200, width: 130, height: 36, fill: colors.blue }),
        svg('rect', { x: 136, y: 178, width: 26, height: 22, fill: '#6f6f78', stroke: INK, 'stroke-width': 2 }),
        svg('path', { d: 'M162,190 H236', stroke: colors.blue, 'stroke-width': 6 }), svg('path', { d: 'M226,182 l12,8 l-12,8', stroke: colors.blue, 'stroke-width': 4, fill: 'none' }),
        label(6, 262, 'River or aquifer', { 'text-anchor': 'start' }), label(150, 170, 'Pump', { 'text-anchor': 'middle', 'font-size': 11 })),
      svg('g', { opacity: dim('grey') },
        svg('path', { d: 'M420,205 H470', stroke: '#6b5a3a', 'stroke-width': 8 }),
        svg('rect', { x: 470, y: 218, width: 90, height: 36, fill: '#9a7f5a' }),
        svg('rect', { x: 500, y: 130, width: 40, height: 56, fill: '#8d8d9a', stroke: INK, 'stroke-width': 2 }),
        svg('path', { d: 'M520,186 V218', stroke: '#6b5a3a', 'stroke-width': 8 }),
        label(554, 276, 'Water to dilute pollution', { 'text-anchor': 'end', 'font-size': 11 }), label(520, 124, 'Wastewater', { 'text-anchor': 'middle', 'font-size': 11 })),
    ];
  }

  function bars() {
    const left = 150;
    const max = 340;
    return [
      svg('rect', { width: W, height: 290, fill: '#fff' }),
      label(20, 26, 'Hidden water used to make things (gallons, approximate)', { 'text-anchor': 'start' }),
      ...items.flatMap(([name, gal], i) => {
        const y = 46 + i * 48;
        const w = Math.max(3, (gal / 1800) * max);
        return [label(left - 8, y + 24, name, { 'text-anchor': 'end', 'font-size': 13 }), svg('rect', { x: left, y, width: w, height: 32, fill: colors.blue, rx: 3 }), label(left + w + 8, y + 24, `about ${gal.toLocaleString()}`, { 'text-anchor': 'start', 'font-size': 13 })];
      }),
    ];
  }

  function select(i) {
    const m = modes[i];
    view.replaceChildren(...(m.key === 'virtual' ? bars() : scene3(m.key)));
    status.replaceChildren(h('strong', {}, `${m.name}: `), m.text);
    bar.draw(i);
  }
  const bar = chips(modes.map((m) => m.name), 0, select);
  const el = panel('Field scene showing blue, green and grey water, and a bar chart of the hidden water in everyday things', view, bar.el, status);
  select(0);
  return el;
}

// ---------- laws and monitoring ----------

function laws() {
  const river = svg('path', { d: 'M0,190 C60,172 110,208 170,190 C210,178 235,190 262,190', fill: 'none', stroke: '#4a90d9', 'stroke-width': 30, 'stroke-linecap': 'butt' });
  const pipeToPlant = svg('path', { d: 'M262,190 H310', stroke: '#4a90d9', 'stroke-width': 10 });
  const pipeToHouse = svg('path', { d: 'M388,190 H470', stroke: '#4a90d9', 'stroke-width': 10 });
  const bracket = (x1, x2, title, sub) => [svg('path', { d: `M${x1},232 v10 H${x2} v-10`, fill: 'none', stroke: INK, 'stroke-width': 3 }), label((x1 + x2) / 2, 260, title, { 'text-anchor': 'middle', 'font-size': 14 }), label((x1 + x2) / 2, 277, sub, { 'text-anchor': 'middle', 'font-size': 11 })];
  const magnifier = (x, y, text, anchor = 'middle') => svg('g', {}, svg('circle', { cx: x, cy: y, r: 12, fill: '#fff', stroke: '#7040c4', 'stroke-width': 3 }), svg('line', { x1: x + 9, y1: y + 9, x2: x + 20, y2: y + 20, stroke: '#7040c4', 'stroke-width': 4 }), label(x, y - 20, text, { 'text-anchor': anchor, 'font-size': 11 }));
  const groups = [
    part(svg('rect', { x: 8, y: 150, width: 262, height: 76, rx: 8, fill: '#f6c744', opacity: 0.35 }), ...bracket(10, 262, 'Clean Water Act', 'Protects rivers, lakes and coasts')),
    part(svg('rect', { x: 290, y: 100, width: 260, height: 126, rx: 8, fill: '#f6c744', opacity: 0.35 }), ...bracket(300, 545, 'Safe Drinking Water Act', 'Protects tap water')),
    overlay(magnifier(200, 150, 'Stream tests'), magnifier(349, 96, 'Plant tests'), magnifier(500, 96, 'Yearly report')),
  ];
  return selector(
    ['Clean Water Act', 'Safe Drinking Water Act', 'Monitoring'],
    groups,
    [
      'Passed in 1972. It regulates pollution that factories and treatment plants discharge into rivers, lakes and coastal waters, and requires permits for point sources. The goal is water safe for fishing and swimming.',
      'Passed in 1974. It sets limits on contaminants in tap water from public water systems and requires them to test their water and report the results. The EPA enforces both laws with the states.',
      'Water is checked at every stage: state agencies like NC DEQ and volunteers test streams, treatment plants test constantly, and suppliers publish a yearly water quality report.',
    ],
    (bar, status) =>
      panel(
        'Journey of water from a factory and river to a treatment plant and a house, showing which law covers each part',
        scene(
          290,
          svg('rect', { width: W, height: 290, fill: '#e8f4fd' }),
          svg('rect', { y: 150, width: W, height: 80, fill: '#c9d9a8', opacity: 0.6 }),
          river,
          pipeToPlant,
          pipeToHouse,
          svg('rect', { x: 30, y: 96, width: 60, height: 50, fill: '#8d8d9a', stroke: INK, 'stroke-width': 2 }),
          svg('rect', { x: 40, y: 72, width: 10, height: 26, fill: '#6b6b78' }),
          svg('path', { d: 'M60,146 V176', stroke: '#6b5a3a', 'stroke-width': 6 }),
          label(98, 124, 'Factory', { 'text-anchor': 'start', 'font-size': 11 }),
          svg('rect', { x: 310, y: 130, width: 78, height: 70, fill: '#8aa0b8', stroke: INK, 'stroke-width': 2 }),
          svg('circle', { cx: 332, cy: 120, r: 14, fill: '#5d7a96', stroke: INK, 'stroke-width': 2 }),
          svg('circle', { cx: 366, cy: 120, r: 14, fill: '#5d7a96', stroke: INK, 'stroke-width': 2 }),
          label(349, 224, 'Treatment plant', { 'text-anchor': 'middle', 'font-size': 11 }),
          svg('rect', { x: 470, y: 150, width: 70, height: 50, fill: '#e8d9c0', stroke: INK, 'stroke-width': 2 }),
          svg('polygon', { points: '462,150 505,118 548,150', fill: '#a34a3a' }),
          svg('path', { d: 'M500,200 v10 h-10', stroke: INK, 'stroke-width': 3, fill: 'none' }),
          label(505, 224, 'Home tap', { 'text-anchor': 'middle', 'font-size': 11 }),
          label(130, 196, 'River', { 'text-anchor': 'middle', 'font-size': 12 }),
          ...groups,
        ),
        bar,
        status,
      ),
  );
}

// ---------- stewardship ----------

function stewardship() {
  const groups = [
    part(
      svg('rect', { x: 134, y: 150, width: 34, height: 42, rx: 5, fill: '#2f6fb5', stroke: INK, 'stroke-width': 2 }),
      svg('path', { d: 'M134,162 H168 M134,178 H168', stroke: INK, 'stroke-width': 2 }),
      svg('path', { d: 'M130,118 V150', stroke: '#6f6f78', 'stroke-width': 4 }),
      label(150, 212, 'Rain barrel', { 'text-anchor': 'middle', 'font-size': 12 }),
    ),
    part(
      ...[405, 455, 505].map((x) => svg('g', {}, svg('rect', { x: x - 4, y: 170, width: 8, height: 36, fill: '#7a5230' }), svg('circle', { cx: x, cy: 160, r: 22, fill: '#4f9a54' }))),
      svg('rect', { x: 390, y: 206, width: 170, height: 10, fill: '#7fb06a' }),
      label(475, 238, 'Stream buffer', { 'text-anchor': 'middle', 'font-size': 12 }),
    ),
    part(
      svg('rect', { x: 52, y: 158, width: 22, height: 7, fill: '#6f6f78' }),
      svg('path', { d: 'M63,166 q-5,8 0,13 q5,-5 0,-13', fill: '#2f7de1' }),
      svg('path', { d: 'M63,186 q-5,8 0,13 q5,-5 0,-13', fill: '#2f7de1' }),
      label(63, 222, 'Fix leaks', { 'text-anchor': 'middle', 'font-size': 12 }),
    ),
    part(
      svg('rect', { x: 278, y: 262, width: 48, height: 12, fill: '#2a2a32', stroke: '#fff', 'stroke-width': 1 }),
      svg('line', { x1: 340, y1: 230, x2: 340, y2: 266, stroke: INK, 'stroke-width': 3 }),
      svg('rect', { x: 316, y: 216, width: 52, height: 22, rx: 4, fill: '#fff', stroke: INK, 'stroke-width': 2 }),
      label(342, 232, 'Only rain!', { 'text-anchor': 'middle', 'font-size': 10 }),
    ),
    part(
      svg('rect', { x: 214, y: 168, width: 36, height: 38, rx: 4, fill: '#b82c45', stroke: INK, 'stroke-width': 2 }),
      svg('rect', { x: 210, y: 162, width: 44, height: 8, rx: 3, fill: '#8f2236' }),
      label(232, 190, '!', { 'text-anchor': 'middle', 'font-size': 18 }),
      label(240, 222, 'Drop-off', { 'text-anchor': 'middle', 'font-size': 12 }),
    ),
  ];
  return selector(
    ['Rain barrel', 'Stream buffer', 'Fix leaks', 'Storm drain', 'Hazardous waste'],
    groups,
    [
      'Collect roof runoff to water plants later. It saves tap water and keeps runoff out of storm drains.',
      'Trees and grass along a bank slow runoff, trap soil, absorb fertilizer and shade the water to keep it cool.',
      'A dripping faucet can waste thousands of gallons a year. Fix leaks and take shorter showers.',
      'Storm drains usually lead straight to a stream with no treatment. Only rain should go down them: no oil, paint, trash or lawn chemicals.',
      'Take old paint, motor oil and chemicals to a hazardous waste drop-off instead of pouring them on the ground or down a drain.',
    ],
    (bar, status) =>
      panel(
        'Neighborhood scene with a rain barrel, a leaky faucet, a hazardous waste bin, a storm drain sign and trees along a stream',
        scene(
          290,
          svg('rect', { width: W, height: 290, fill: '#e8f4fd' }),
          svg('rect', { y: 192, width: W, height: 70, fill: '#a5c96a' }),
          svg('rect', { y: 262, width: W, height: 28, fill: '#6f6f78' }),
          svg('path', { d: 'M380,226 C430,214 480,240 560,226', fill: 'none', stroke: '#4a90d9', 'stroke-width': 22 }),
          svg('rect', { x: 30, y: 112, width: 100, height: 80, fill: '#e8d9c0', stroke: INK, 'stroke-width': 2 }),
          svg('polygon', { points: '22,112 80,70 138,112', fill: '#a34a3a' }),
          svg('rect', { x: 86, y: 140, width: 24, height: 52, fill: '#8a6a4a' }),
          ...groups,
        ),
        bar,
        status,
      ),
  );
}

export function renderDiagram(visual) {
  switch (visual.type) {
    case 'watershare':
      return waterShare();
    case 'watershed':
      return watershed();
    case 'carbonsink':
      return carbonSink();
    case 'sixtests':
      return sixTests();
    case 'turbidity':
      return turbidity();
    case 'bugs':
      return bugs();
    case 'footprint':
      return footprint();
    case 'laws':
      return laws();
    case 'stewardship':
      return stewardship();
    default:
      return null;
  }
}
