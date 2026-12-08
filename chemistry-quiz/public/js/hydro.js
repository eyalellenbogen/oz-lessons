import { h, svg } from './dom.js';

export const INK = '#24212e';
export const W = 560;

/** Wraps an SVG and its controls in the shared card. */
export function panel(label, svgEl, ...rest) {
  svgEl.setAttribute('class', 'hydro-svg');
  svgEl.setAttribute('role', 'img');
  svgEl.setAttribute('aria-label', label);
  return h('div', { class: 'hydro' }, svgEl, ...rest);
}

export function scene(height, ...children) {
  return svg('svg', { viewBox: `0 0 ${W} ${height}` }, ...children);
}

export function info() {
  return h('p', { class: 'hydro-info', 'aria-live': 'polite' });
}

export function chips(items, current, onPick) {
  const bar = h('div', { class: 'presets' });
  const draw = (index) => {
    bar.replaceChildren(
      ...items.map((label, i) =>
        h('button', { type: 'button', class: `chip${i === index ? ' on' : ''}`, 'aria-pressed': String(i === index), onClick: () => onPick(i) }, label),
      ),
    );
  };
  draw(current);
  return { el: bar, draw };
}

export function arrowDefs(id, color, size = 6) {
  return svg(
    'defs',
    {},
    svg('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto' }, svg('path', { d: 'M0,0 L10,5 L0,10 z', fill: color })),
  );
}

export const label = (x, y, text, extra = {}) => svg('text', { x, y, class: 'hy-label', ...extra }, text);

// ---------- water cycle ----------

function waterCycle() {
  const steps = [
    { name: 'Evaporation', text: 'The Sun gives water molecules energy. They speed up and escape the ocean surface as water vapor.' },
    { name: 'Transpiration', text: 'Plants pull water up through their roots and release water vapor from their leaves.' },
    { name: 'Condensation', text: 'Rising vapor cools. Molecules lose energy, slow down and clump into tiny droplets: clouds.' },
    { name: 'Precipitation', text: 'Droplets combine until they are heavy. Gravity pulls them down as rain, snow, sleet or hail.' },
    { name: 'Runoff', text: 'Water that cannot soak in flows downhill over the surface into streams, rivers and back to the ocean.' },
    { name: 'Infiltration', text: 'Water soaks into the soil and moves down to the water table, recharging groundwater.' },
  ];
  const arrow = (d, color = '#1d6fb8', extra = {}) => svg('path', { d, fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-linecap': 'round', 'marker-end': 'url(#hy-arrow-blue)', ...extra });
  const groups = [
    svg('g', {}, arrow('M110,192 C110,140 190,95 262,72'), label(60, 140, 'Evaporation')),
    svg('g', {}, arrow('M545,146 C540,95 440,62 352,62'), label(545, 130, 'Transpiration', { 'text-anchor': 'end' })),
    svg('g', {}, svg('g', { fill: '#fff', stroke: '#9bb3c7' }, svg('ellipse', { cx: 300, cy: 58, rx: 48, ry: 20 }), svg('ellipse', { cx: 272, cy: 66, rx: 28, ry: 16 }), svg('ellipse', { cx: 330, cy: 68, rx: 30, ry: 15 })), label(300, 24, 'Condensation', { 'text-anchor': 'middle' })),
    svg('g', {}, ...[340, 357, 374].map((x) => svg('line', { x1: x, y1: 90, x2: x - 6, y2: 140, stroke: '#1d6fb8', 'stroke-width': 3, 'stroke-dasharray': '5 5', 'stroke-linecap': 'round' })), label(332, 112, 'Precipitation', { 'text-anchor': 'end' })),
    svg('g', {}, arrow('M362,152 L306,195 H238', '#0b4f8a'), label(272, 186, 'Runoff', { 'text-anchor': 'middle' })),
    svg('g', {}, arrow('M470,206 V268'), arrow('M505,206 V268'), label(487, 240, 'Infiltration', { 'text-anchor': 'middle' })),
  ];
  const text = info();
  let current = 0;
  const bar = chips(
    steps.map((s) => s.name),
    0,
    (i) => select(i),
  );
  function select(i) {
    current = i;
    groups.forEach((g, k) => g.setAttribute('class', `hy-part${k === i ? ' on' : ''}`));
    text.replaceChildren(h('strong', {}, `${steps[i].name}: `), steps[i].text);
    bar.draw(current);
  }
  const el = panel(
    'Water cycle diagram with the ocean, a cloud, a hill, a tree and groundwater',
    scene(
      320,
      arrowDefs('hy-arrow-blue', '#1d6fb8'),
      svg('rect', { width: W, height: 320, fill: '#e8f4fd' }),
      svg('circle', { cx: 50, cy: 45, r: 24, fill: '#f6c744' }),
      svg('rect', { x: 0, y: 200, width: 230, height: 120, fill: '#4a90d9' }),
      svg('rect', { x: 230, y: 200, width: 330, height: 120, fill: '#b98c5a' }),
      svg('rect', { x: 230, y: 268, width: 330, height: 52, fill: '#7fb6e6' }),
      svg('polygon', { points: '300,200 420,110 530,200', fill: '#8fb98b' }),
      svg('rect', { x: 541, y: 176, width: 8, height: 24, fill: '#7a5230' }),
      svg('circle', { cx: 545, cy: 166, r: 15, fill: '#4f9a54' }),
      label(115, 262, 'Ocean', { 'text-anchor': 'middle', fill: '#fff' }),
      label(400, 300, 'Groundwater', { 'text-anchor': 'middle' }),
      ...groups,
    ),
    bar.el,
    text,
  );
  select(0);
  return el;
}

// ---------- water table ----------

function waterTable() {
  const range = h('input', { type: 'range', min: 0, max: 100, value: 45, class: 'hy-range', 'aria-label': 'Weather from drought to heavy rain' });
  const status = info();
  const scn = svg('svg', { viewBox: `0 0 ${W} 310` });
  const surface = 110;
  const dip = 140;

  function draw() {
    const level = Number(range.value);
    const wt = 245 - level * 1.5;
    const shallowDry = wt > 220;
    const basementWet = wt < 150;
    const wetland = wt < dip;
    const parts = [
      svg('rect', { width: W, height: 310, fill: '#e8f4fd' }),
      svg('path', { d: `M0,${surface} H330 V${dip} H430 V${surface} H${W} V310 H0 Z`, fill: '#b98c5a' }),
      svg('rect', { x: 0, y: wt, width: W, height: 310 - wt, fill: '#7fb6e6' }),
      wetland && svg('rect', { x: 330, y: wt, width: 100, height: dip - wt, fill: '#2f6fb5' }),
      svg('line', { x1: 0, y1: wt, x2: W, y2: wt, stroke: '#0b4f8a', 'stroke-width': 2, 'stroke-dasharray': '6 4' }),
      label(470, wt - 6, 'Water table', { 'text-anchor': 'end', fill: '#0b4f8a' }),
      label(12, 296, 'Saturated zone'),
      label(270, 128, 'Land surface', { 'text-anchor': 'start' }),
      // house with basement
      svg('rect', { x: 80, y: 66, width: 80, height: 44, fill: '#e8d9c0', stroke: INK }),
      svg('polygon', { points: '72,66 120,36 168,66', fill: '#a34a3a' }),
      svg('rect', { x: 90, y: surface, width: 60, height: 40, fill: basementWet ? '#2f6fb5' : '#f2f2f2', stroke: INK }),
      label(120, 135, 'Basement', { 'text-anchor': 'middle', fill: basementWet ? '#fff' : INK }),
      // shallow well
      svg('rect', { x: 226, y: surface, width: 12, height: 110, fill: shallowDry ? '#f2f2f2' : '#2f6fb5', stroke: INK }),
      label(232, 98, 'Shallow well', { 'text-anchor': 'middle' }),
      shallowDry && label(232, 250, 'DRY', { 'text-anchor': 'middle', fill: '#b82c45' }),
      // deep well
      svg('rect', { x: 484, y: surface, width: 12, height: 175, fill: '#2f6fb5', stroke: INK }),
      label(490, 98, 'Deep well', { 'text-anchor': 'middle' }),
      wetland && label(380, dip - 4 - Math.min(dip - wt, 20), 'Wetland / pond', { 'text-anchor': 'middle' }),
    ];
    scn.replaceChildren(...parts.filter(Boolean));
    const notes = [];
    if (shallowDry) notes.push('The water table is below the shallow well, so it runs dry. The deep well still reaches water. Streams and wetlands dry up.');
    else if (basementWet) notes.push('The water table is above the basement floor: basements flood and septic systems fail. Pollution reaches groundwater fast.');
    else if (wetland) notes.push('The water table reaches the surface in the low spot, so a wetland forms. Both wells work.');
    else notes.push('A normal water table: wells have water and the ground is dry enough to build on.');
    status.replaceChildren(h('strong', {}, `${level < 30 ? 'Drought' : level > 70 ? 'Heavy rain' : 'Normal weather'}. `), ...notes);
  }
  range.addEventListener('input', draw);
  draw();
  return panel(
    'Cross-section showing how the water table moves up and down',
    scn,
    h('label', { class: 'hy-slider' }, h('span', {}, 'Drought'), range, h('span', {}, 'Heavy rain')),
    status,
  );
}

// ---------- density sandbox ----------

function density() {
  const presets = [
    { name: 'Warm tropical surface', t: 28, s: 35 },
    { name: 'Cold polar water', t: 1, s: 35 },
    { name: 'River water', t: 15, s: 0 },
    { name: 'Salty (lots of evaporation)', t: 28, s: 40 },
    { name: 'Glacier meltwater', t: 1, s: 2 },
  ];
  const state = { t: 15, s: 20 };
  const temp = h('input', { type: 'range', min: 0, max: 30, value: state.t, class: 'hy-range', 'aria-label': 'Temperature' });
  const salt = h('input', { type: 'range', min: 0, max: 40, value: state.s, class: 'hy-range', 'aria-label': 'Salinity' });
  const tempOut = h('b', {});
  const saltOut = h('b', {});
  const status = info();
  const blob = svg('circle', { cx: 280, cy: 0, r: 26, fill: '#f6c744', stroke: INK, 'stroke-width': 2, class: 'hy-blob' });
  const rho = (t, s) => 1000 + 0.78 * s - 0.25 * (t - 4);
  const lo = 994;
  const hi = 1030;
  const top = 20;
  const bottom = 270;
  const yOf = (d) => top + 26 + ((Math.min(hi, Math.max(lo, d)) - lo) / (hi - lo)) * (bottom - top - 52);

  const bar = chips(
    presets.map((p) => p.name),
    -1,
    (i) => {
      temp.value = presets[i].t;
      salt.value = presets[i].s;
      update(i);
    },
  );
  function update(preset = -1) {
    state.t = Number(temp.value);
    state.s = Number(salt.value);
    const d = rho(state.t, state.s);
    tempOut.textContent = `${state.t} °C`;
    saltOut.textContent = `${state.s} ppt`;
    blob.setAttribute('style', `transform: translateY(${yOf(d)}px)`);
    const depth = d < 1010 ? 'floats near the top' : d < 1022 ? 'settles in the middle' : 'sinks toward the bottom';
    status.replaceChildren(
      h('strong', {}, `Density ${d.toFixed(1)} kg/m³ (illustrative): `),
      `this water ${depth}. ${state.t <= 5 ? 'It is cold, which makes it denser. ' : state.t >= 20 ? 'It is warm, which makes it less dense. ' : ''}${state.s >= 30 ? 'It is salty, which makes it denser.' : state.s <= 5 ? 'It is fresh, which makes it less dense.' : ''}`,
    );
    bar.draw(preset);
  }
  temp.addEventListener('input', () => update());
  salt.addEventListener('input', () => update());

  const el = panel(
    'Water tank where a water drop settles at the depth that matches its density',
    scene(
      290,
      svg('defs', {}, svg('linearGradient', { id: 'hy-density-grad', x1: 0, y1: 0, x2: 0, y2: 1 }, svg('stop', { offset: '0%', 'stop-color': '#cfeaff' }), svg('stop', { offset: '100%', 'stop-color': '#1d4f8f' }))),
      svg('rect', { width: W, height: 290, fill: '#fff' }),
      svg('rect', { x: 150, y: top - 8, width: 260, height: bottom - top + 16, fill: 'url(#hy-density-grad)', stroke: INK, 'stroke-width': 2, rx: 6 }),
      label(140, top + 8, 'Less dense', { 'text-anchor': 'end' }),
      label(140, bottom, 'More dense', { 'text-anchor': 'end' }),
      label(420, top + 8, 'warm / fresh', { 'text-anchor': 'start' }),
      label(420, bottom, 'cold / salty', { 'text-anchor': 'start' }),
      blob,
    ),
    bar.el,
    h('label', { class: 'hy-slider' }, h('span', {}, 'Temperature'), temp, tempOut),
    h('label', { class: 'hy-slider' }, h('span', {}, 'Salinity'), salt, saltOut),
    status,
  );
  update();
  return el;
}

// ---------- ocean zones ----------

function oceanZones() {
  const zones = [
    { name: 'Sunlight zone', depth: '0-200 m', light: 'Plenty of light', life: 'Most biodiversity. Phytoplankton photosynthesize here and feed the food web.', y: 20, h: 90, a: '#58b4f0', b: '#2f86d1' },
    { name: 'Twilight zone', depth: '200-1,000 m', light: 'Dim light, no photosynthesis', life: 'Many animals rise toward the surface at night to feed. Colder and darker.', y: 110, h: 90, a: '#2f86d1', b: '#1d4f8f' },
    { name: 'Midnight zone', depth: 'Below 1,000 m', light: 'No light at all', life: 'Cold, crushing pressure. Life depends on marine snow, scavenging, predation and chemosynthesis at vents.', y: 200, h: 90, a: '#1d4f8f', b: '#0b1f3d' },
  ];
  const status = info();
  const bands = zones.map((z, i) => {
    const band = svg('rect', { x: 40, y: z.y, width: 480, height: z.h, fill: `url(#hy-zone-${i})`, class: 'hy-zone', tabindex: 0, role: 'button', 'aria-label': z.name });
    band.addEventListener('click', () => select(i));
    band.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select(i);
      }
    });
    return band;
  });
  const snow = Array.from({ length: 14 }, (_, i) => svg('circle', { cx: 70 + ((i * 97) % 440), cy: 28, r: 2.2, fill: '#fff', class: 'hy-snow', style: `animation-delay:${(i * 0.7).toFixed(1)}s` }));
  const bar = chips(
    zones.map((z) => z.name),
    0,
    (i) => select(i),
  );
  function select(i) {
    bands.forEach((b, k) => b.setAttribute('stroke', k === i ? '#f6c744' : 'none'));
    bands.forEach((b, k) => b.setAttribute('stroke-width', k === i ? 4 : 0));
    status.replaceChildren(h('strong', {}, `${zones[i].name} (${zones[i].depth}). `), `${zones[i].light}. ${zones[i].life}`);
    bar.draw(i);
  }
  const el = panel(
    'Ocean depth diagram with the sunlight, twilight and midnight zones, marine snow and a hydrothermal vent',
    scene(
      310,
      svg('defs', {}, ...zones.map((z, i) => svg('linearGradient', { id: `hy-zone-${i}`, x1: 0, y1: 0, x2: 0, y2: 1 }, svg('stop', { offset: '0%', 'stop-color': z.a }), svg('stop', { offset: '100%', 'stop-color': z.b })))),
      svg('rect', { width: W, height: 310, fill: '#fff' }),
      ...bands,
      svg('g', { fill: '#7fdc8a' }, ...[90, 130, 200, 260, 330, 400, 470].map((x, i) => svg('circle', { cx: x, cy: 40 + ((i * 23) % 50), r: 4 }))),
      svg('g', { fill: '#ffd27a' }, svg('ellipse', { cx: 180, cy: 70, rx: 16, ry: 7 }), svg('polygon', { points: '162,70 150,62 150,78' }), svg('ellipse', { cx: 360, cy: 92, rx: 12, ry: 5 }), svg('polygon', { points: '348,92 340,86 340,98' })),
      svg('g', { fill: '#9fb7d6' }, svg('ellipse', { cx: 250, cy: 160, rx: 14, ry: 6 }), svg('polygon', { points: '236,160 228,154 228,166' })),
      svg('circle', { cx: 430, cy: 240, r: 4, fill: '#ffe066' }),
      svg('path', { d: 'M430,240 Q410,255 395,262', stroke: '#ffe066', fill: 'none' }),
      svg('polygon', { points: '100,290 118,255 136,290', fill: '#6b4a3a' }),
      svg('g', { stroke: '#ff9f6b', 'stroke-width': 2, fill: 'none' }, svg('path', { d: 'M118,255 q-6,-14 0,-26 q6,-12 0,-22' })),
      ...snow,
      label(52, 36, 'Sunlight zone', { fill: '#fff' }),
      label(52, 126, 'Twilight zone', { fill: '#fff' }),
      label(52, 216, 'Midnight zone', { fill: '#fff' }),
      label(150, 280, 'Hydrothermal vent', { fill: '#fff' }),
      label(518, 300, 'Marine snow falls from above', { 'text-anchor': 'end', fill: '#fff' }),
    ),
    bar.el,
    status,
  );
  select(0);
  return el;
}

// ---------- Coriolis and gyres ----------

function coriolis() {
  let north = true;
  const status = info();
  const view = svg('svg', { viewBox: `0 0 ${W} 280` });
  const bar = chips(['Northern Hemisphere', 'Southern Hemisphere'], 0, (i) => {
    north = i === 0;
    draw();
  });

  function draw() {
    const dir = north ? 1 : -1;
    const cx = 410;
    const cy = 140;
    const r = 70;
    const pt = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
    const arcs = [0, 90, 180, 270].map((start) => {
      const from = start + 10 * dir;
      const to = start + 80 * dir;
      const [x1, y1] = pt(from);
      const [x2, y2] = pt(to);
      return svg('path', { d: `M${x1},${y1} A${r},${r} 0 0 ${north ? 1 : 0} ${x2},${y2}`, fill: 'none', stroke: '#1d6fb8', 'stroke-width': 5, 'stroke-linecap': 'round', 'marker-end': 'url(#hy-arrow-gyre)' });
    });
    const bend = 80 * dir;
    view.replaceChildren(
      arrowDefs('hy-arrow-gyre', '#1d6fb8', 3),
      svg('rect', { width: W, height: 280, fill: '#fff' }),
      label(130, 22, 'Moving water, seen from above', { 'text-anchor': 'middle' }),
      svg('line', { x1: 130, y1: 250, x2: 130, y2: 50, stroke: '#9aa3b2', 'stroke-width': 3, 'stroke-dasharray': '6 6' }),
      svg('path', { d: `M130,250 Q${130 + bend},170 ${130 + bend * 1.1},50`, fill: 'none', stroke: '#e5484d', 'stroke-width': 4, 'marker-end': 'url(#hy-arrow-gyre)' }),
      svg('circle', { cx: 130, cy: 250, r: 6, fill: INK }),
      label(130, 268, 'Dashed: no rotation. Red: with rotation', { 'text-anchor': 'middle', 'font-size': 11 }),
      label(cx, 22, `${north ? 'North' : 'South'} gyre`, { 'text-anchor': 'middle' }),
      svg('circle', { cx, cy, r: 100, fill: '#e8f4fd', stroke: '#9bb3c7' }),
      ...arcs,
      label(cx, cy + 5, north ? 'Clockwise' : 'Counterclockwise', { 'text-anchor': 'middle' }),
    );
    status.replaceChildren(
      h('strong', {}, `${north ? 'Northern' : 'Southern'} Hemisphere: `),
      `Earth's rotation (the Coriolis effect) bends moving water to the ${north ? 'RIGHT' : 'LEFT'}, so gyres turn ${north ? 'clockwise' : 'counterclockwise'}.`,
    );
    bar.draw(north ? 0 : 1);
  }
  const el = panel('Coriolis effect bending a path and a gyre turning in each hemisphere', view, bar.el, status);
  draw();
  return el;
}

// ---------- eutrophication ----------

function eutrophication() {
  const steps = [
    { name: '1. Excess nutrients', text: 'Fertilizer, animal waste and sewage wash into the pond with runoff, loading it with nitrates and phosphates.', algae: 0, dead: 0, bacteria: 0, nutrients: 1, fish: 3, oxygen: 90 },
    { name: '2. Algal bloom', text: 'The nutrients act like fertilizer. Algae multiply into a thick green layer that blocks sunlight for plants below.', algae: 0.85, dead: 0, bacteria: 0, nutrients: 0.5, fish: 3, oxygen: 80 },
    { name: '3. Die-off', text: 'The crowded algae run out of light and nutrients and die. Dead algae sink toward the bottom.', algae: 0.35, dead: 1, bacteria: 0, nutrients: 0, fish: 3, oxygen: 65 },
    { name: '4. Decomposition', text: 'Bacteria feast on the dead algae. They use up huge amounts of dissolved oxygen as they decompose it.', algae: 0, dead: 0.7, bacteria: 1, nutrients: 0, fish: 2, oxygen: 30 },
    { name: '5. Low oxygen', text: 'Dissolved oxygen is too low for fish and other animals. A dead zone forms.', algae: 0, dead: 0.3, bacteria: 0.6, nutrients: 0, fish: 0, oxygen: 6 },
  ];
  const status = info();
  const view = svg('svg', { viewBox: `0 0 ${W} 290` });
  let current = 0;
  const bar = chips(
    steps.map((s) => s.name),
    0,
    (i) => select(i),
  );
  const fish = (x, y, alive) =>
    svg(
      'g',
      { transform: alive ? `translate(${x},${y})` : `translate(${x},${y}) scale(1,-1)`, opacity: alive ? 1 : 0.8 },
      svg('ellipse', { rx: 18, ry: 9, fill: alive ? '#ff9f4a' : '#aab2bd' }),
      svg('polygon', { points: '16,0 30,-9 30,9', fill: alive ? '#ff9f4a' : '#aab2bd' }),
      alive ? svg('circle', { cx: -9, cy: -2, r: 2, fill: INK }) : svg('path', { d: 'M-12,-5 l6,6 M-6,-5 l-6,6', stroke: INK, 'stroke-width': 1.5 }),
    );
  function select(i) {
    current = i;
    const s = steps[i];
    const parts = [
      svg('rect', { width: W, height: 290, fill: '#e8f4fd' }),
      svg('rect', { x: 0, y: 90, width: 150, height: 40, fill: '#7fb06a' }),
      label(75, 114, 'Farm / lawn', { 'text-anchor': 'middle', fill: '#fff' }),
      svg('rect', { x: 150, y: 130, width: 410, height: 150, fill: i >= 3 ? '#4d7a6a' : i >= 1 ? '#5aa07f' : '#4a90d9', rx: 6 }),
      svg('rect', { x: 150, y: 130, width: 410, height: 22, fill: '#5fbf4a', opacity: s.algae, rx: 6 }),
      ...Array.from({ length: 7 }, (_, k) => svg('circle', { cx: 200 + k * 55, cy: 255 - (k % 2) * 8, r: 6, fill: '#6b4a2a', opacity: s.dead })),
      ...Array.from({ length: 10 }, (_, k) => svg('circle', { cx: 175 + k * 38, cy: 215 + (k % 3) * 14, r: 3, fill: '#ffd24a', opacity: s.bacteria })),
      ...Array.from({ length: 5 }, (_, k) => svg('circle', { cx: 110 + k * 28, cy: 122 + k * 9, r: 4, fill: '#8a5a2a', opacity: s.nutrients })),
      ...[0, 1, 2].map((k) => (k < s.fish ? fish(260 + k * 90, 190 + (k % 2) * 25, true) : fish(260 + k * 90, 150, false))),
      label(280, 124, 'Pond', { 'text-anchor': 'middle' }),
      label(150, 20, 'Dissolved oxygen', { 'text-anchor': 'start' }),
      svg('rect', { x: 150, y: 28, width: 260, height: 16, fill: '#fff', stroke: INK, rx: 8 }),
      svg('rect', { x: 150, y: 28, width: (260 * s.oxygen) / 100, height: 16, fill: s.oxygen > 50 ? '#3aa876' : s.oxygen > 20 ? '#f2b01e' : '#e5484d', rx: 8, class: 'hy-bar' }),
    ];
    view.replaceChildren(...parts);
    status.replaceChildren(h('strong', {}, `${s.name}: `), s.text);
    bar.draw(current);
  }
  const el = panel('Pond showing the steps of eutrophication from nutrient runoff to dead fish', view, bar.el, status);
  select(0);
  return el;
}

// ---------- pH scale ----------

function phScale() {
  const examples = ['Battery acid', 'Stomach acid', 'Lemon juice', 'Vinegar', 'Tomato juice', 'Black coffee', 'Milk', 'Pure water', 'Sea water', 'Baking soda', 'Milk of magnesia', 'Ammonia', 'Soapy water', 'Bleach', 'Drain cleaner'];
  const colors = ['#e5484d', '#ea5a3c', '#ee7a2c', '#f3a526', '#f6c744', '#d9d44a', '#a6cf55', '#5fbf6a', '#3fb5a1', '#3a9fd0', '#3a7be0', '#4f5fd8', '#6a4fd0', '#7f45c4', '#8f3aa8'];
  const range = h('input', { type: 'range', min: 0, max: 14, step: 1, value: 7, class: 'hy-range', 'aria-label': 'pH value' });
  const status = info();
  const marker = svg('g', {});
  const x = (v) => 30 + (v / 14) * 500;
  const view = svg(
    'svg',
    { viewBox: `0 0 ${W} 170` },
    svg('rect', { width: W, height: 170, fill: '#fff' }),
    ...colors.map((c, i) => svg('rect', { x: x(i) - 17, y: 50, width: 35, height: 40, fill: c })),
    ...colors.map((_, i) => svg('text', { x: x(i), y: 110, class: 'hy-label', 'text-anchor': 'middle' }, i)),
    label(30, 30, 'Acidic', { 'text-anchor': 'start' }),
    label(280, 30, 'Neutral', { 'text-anchor': 'middle' }),
    label(530, 30, 'Basic', { 'text-anchor': 'end' }),
    svg('rect', { x: x(6.5), y: 124, width: x(8.5) - x(6.5), height: 8, fill: '#3aa876', rx: 3 }),
    label(x(7.5), 150, 'Healthy streams: about 6.5 to 8.5', { 'text-anchor': 'middle', 'font-size': 11 }),
    marker,
  );
  function update() {
    const v = Number(range.value);
    marker.replaceChildren(svg('rect', { x: x(v) - 19, y: 46, width: 38, height: 48, fill: 'none', stroke: INK, 'stroke-width': 3, rx: 4 }));
    const kind = v < 7 ? 'acidic' : v > 7 ? 'basic' : 'neutral';
    const times = Math.pow(10, Math.abs(7 - v));
    status.replaceChildren(
      h('strong', {}, `pH ${v}: ${kind}. `),
      `Example: ${examples[v].toLowerCase()}. `,
      v === 7 ? 'Pure water is the neutral reference.' : `That is ${times.toLocaleString()} times ${v < 7 ? 'more acidic' : 'more basic'} than pH 7, because each pH step is a 10x change.`,
    );
  }
  range.addEventListener('input', update);
  update();
  return panel('pH scale from 0 to 14 with a slider', view, h('label', { class: 'hy-slider' }, h('span', {}, 'pH'), range, h('span', {})), status);
}

// ---------- water treatment ----------

function treatment() {
  const steps = [
    { name: 'Coagulation', text: 'A coagulant such as alum is added. It makes tiny suspended particles stick together.', water: '#b79a6c' },
    { name: 'Flocculation', text: 'Gentle mixing grows the small clumps into larger, heavier floc.', water: '#c1a77c' },
    { name: 'Sedimentation', text: 'The heavy floc sinks to the bottom of the basin as sludge and the clearer water moves on.', water: '#a9c2cc' },
    { name: 'Filtration', text: 'Water trickles through sand, gravel and charcoal, which catch the small particles and some germs.', water: '#9fd0f2' },
    { name: 'Disinfection', text: 'Chlorine or another disinfectant kills the remaining bacteria and viruses and protects the water in the pipes.', water: '#8fd3f4' },
  ];
  const status = info();
  const view = svg('svg', { viewBox: `0 0 ${W} 250` });
  const bar = chips(
    steps.map((s, i) => `${i + 1}. ${s.name}`),
    0,
    (i) => select(i),
  );
  const rand = (seed) => {
    const v = Math.sin(seed * 9301 + 49297) * 233280;
    return v - Math.floor(v);
  };
  function tank(i, on) {
    const x = 14 + i * 108;
    const y = 50;
    const w = 90;
    const hgt = 150;
    const g = [];
    g.push(svg('rect', { x, y, width: w, height: hgt, fill: steps[i].water, stroke: on ? '#f6c744' : INK, 'stroke-width': on ? 5 : 2, rx: 6 }));
    const dots = (n, size, color, fromY, toY) =>
      Array.from({ length: n }, (_, k) => svg('circle', { cx: x + 10 + rand(i * 50 + k) * (w - 20), cy: fromY + rand(i * 70 + k + 5) * (toY - fromY), r: size, fill: color }));
    if (i === 0) g.push(...dots(26, 2, '#7a5a30', y + 12, y + hgt - 10));
    if (i === 1) g.push(...dots(12, 4, '#7a5a30', y + 12, y + hgt - 10));
    if (i === 2) {
      g.push(...dots(8, 6, '#7a5a30', y + hgt - 24, y + hgt - 8));
      g.push(label(x + w / 2, y + hgt - 30, 'sludge', { 'text-anchor': 'middle', 'font-size': 11 }));
    }
    if (i === 3) {
      g.push(svg('rect', { x: x + 6, y: y + 80, width: w - 12, height: 24, fill: '#e3c88a' }), svg('rect', { x: x + 6, y: y + 104, width: w - 12, height: 20, fill: '#8d8d8d' }), svg('rect', { x: x + 6, y: y + 124, width: w - 12, height: 18, fill: '#444' }));
      g.push(...dots(5, 3, '#59b35f', y + 14, y + 70));
    }
    if (i === 4) g.push(...dots(6, 5, '#59b35f', y + 20, y + hgt - 20), ...dots(6, 2, '#fff', y + 20, y + hgt - 20));
    g.push(label(x + w / 2, y - 10, steps[i].name, { 'text-anchor': 'middle', 'font-size': 11 }));
    if (i < steps.length - 1) g.push(svg('path', { d: `M${x + w + 2},${y + 20} h${14}`, stroke: INK, 'stroke-width': 2, 'marker-end': 'url(#hy-arrow-ink)' }));
    return svg('g', {}, ...g);
  }
  function select(i) {
    view.replaceChildren(arrowDefs('hy-arrow-ink', INK), svg('rect', { width: W, height: 250, fill: '#fff' }), ...steps.map((_, k) => tank(k, k === i)), label(14, 235, 'Muddy raw water', { 'text-anchor': 'start', 'font-size': 11 }), label(546, 235, 'Safe to drink', { 'text-anchor': 'end', 'font-size': 11 }));
    status.replaceChildren(h('strong', {}, `${steps[i].name}: `), steps[i].text, i === 4 ? ' Green dots are germs; white dots are disinfectant.' : '');
    bar.draw(i);
  }
  const el = panel('Five water treatment tanks from muddy raw water to disinfected water', view, bar.el, status);
  select(0);
  return el;
}

// ---------- aquifers ----------

function aquifer() {
  const modes = [
    { name: 'The layers', text: 'The unconfined aquifer is open to the surface above, and its top is the water table. The confined aquifer is trapped under a layer of clay, so its water is under pressure.' },
    { name: 'Rain and recharge', text: 'Rain soaks straight into the unconfined aquifer, so the water table rises. The confined aquifer can only refill where it reaches the surface (the recharge area), so it refills slowly.' },
    { name: 'Surface spill', text: 'A spill soaks down into the unconfined aquifer and spreads toward the shallow well. The clay layer protects the confined aquifer, so unconfined aquifers are more easily polluted.' },
    { name: 'Tapping with wells', text: 'A shallow well reaches below the water table and a pump lifts the water. An artesian well is drilled through the clay into the confined aquifer, where pressure pushes the water up (it can even flow without pumping).' },
  ];
  const status = info();
  const view = svg('svg', { viewBox: `0 0 ${W} 320` });
  const bar = chips(
    modes.map((m) => m.name),
    0,
    (i) => draw(i),
  );
  const surface = 100;

  function draw(mode) {
    const wt = mode === 1 ? 128 : 150;
    const spill = mode === 2;
    const parts = [
      svg('rect', { width: W, height: 320, fill: '#e8f4fd' }),
      svg('rect', { x: 0, y: surface, width: W, height: 220, fill: '#c9a36b' }),
      svg('rect', { x: 60, y: surface, width: 500, height: 90, fill: '#e3c88a' }),
      svg('rect', { x: 60, y: wt, width: 500, height: 190 - wt, fill: '#7fb6e6' }),
      svg('rect', { x: 60, y: 190, width: 500, height: 25, fill: '#9b6b4f' }),
      svg('rect', { x: 0, y: 215, width: 560, height: 50, fill: '#4f8fcf' }),
      svg('rect', { x: 0, y: surface, width: 60, height: 115, fill: '#e3c88a' }),
      svg('rect', { x: 0, y: 265, width: 560, height: 55, fill: '#6f6f78' }),
      svg('line', { x1: 60, y1: wt, x2: W, y2: wt, stroke: '#0b4f8a', 'stroke-width': 2, 'stroke-dasharray': '6 4' }),
      label(540, wt - 6, 'Water table', { 'text-anchor': 'end', fill: '#0b4f8a' }),
      label(300, 297, 'Bedrock', { 'text-anchor': 'middle', fill: '#fff' }),
      label(30, 150, 'Recharge', { 'text-anchor': 'middle', 'font-size': 11 }),
      label(30, 164, 'area', { 'text-anchor': 'middle', 'font-size': 11 }),
      // shallow well
      svg('rect', { x: 184, y: surface - 6, width: 12, height: 82, fill: spill ? '#8b2f2f' : '#2f6fb5', stroke: INK }),
      label(190, 86, 'Shallow well', { 'text-anchor': 'middle', 'font-size': 11 }),
      // artesian well
      svg('rect', { x: 444, y: surface - 12, width: 12, height: 152, fill: '#2f6fb5', stroke: INK }),
      label(450, 74, 'Artesian well', { 'text-anchor': 'middle', 'font-size': 11 }),
      mode === 3 && svg('path', { d: 'M450,88 q-18,-22 -34,4 M450,88 q18,-22 34,4', fill: 'none', stroke: '#2f6fb5', 'stroke-width': 3 }),
      mode === 3 && svg('line', { x1: 0, y1: 88, x2: W, y2: 88, stroke: '#7040c4', 'stroke-width': 1.5, 'stroke-dasharray': '3 5' }),
      mode === 3 && label(76, 82, 'Pressure level', { 'text-anchor': 'start', fill: '#7040c4', 'font-size': 11 }),
    ];
    if (mode === 1) {
      parts.push(...[130, 210, 290, 370, 500].map((x) => svg('line', { x1: x, y1: 22, x2: x - 6, y2: 78, stroke: '#1d6fb8', 'stroke-width': 3, 'stroke-dasharray': '5 5', 'stroke-linecap': 'round' })));
      parts.push(arrowDefs('hy-arrow-recharge', '#1d6fb8', 3), svg('path', { d: 'M30,60 V135', stroke: '#1d6fb8', 'stroke-width': 4, 'marker-end': 'url(#hy-arrow-recharge)' }));
    }
    if (spill) {
      parts.push(
        svg('ellipse', { cx: 250, cy: surface - 4, rx: 26, ry: 8, fill: '#222' }),
        svg('polygon', { points: `236,${surface} 264,${surface} 330,${wt + 14} 200,${wt + 14}`, fill: '#c0392b', opacity: 0.55 }),
        svg('ellipse', { cx: 265, cy: wt + 14, rx: 80, ry: 14, fill: '#c0392b', opacity: 0.55 }),
        label(250, 70, 'Spill', { 'text-anchor': 'middle' }),
      );
    }
    parts.push(
label(300, 175, 'Unconfined aquifer', { 'text-anchor': 'middle' }),
label(300, 207, 'Clay (confining layer)', { 'text-anchor': 'middle', fill: '#fff' }),
label(300, 246, 'Confined aquifer', { 'text-anchor': 'middle', fill: '#fff' }),
    );
    view.replaceChildren(...parts.filter(Boolean));
    status.replaceChildren(h('strong', {}, `${modes[mode].name}: `), modes[mode].text);
    bar.draw(mode);
  }
  const el = panel('Cross-section of an unconfined aquifer above a clay layer and a confined aquifer, with two wells', view, bar.el, status);
  draw(0);
  return el;
}

// ---------- global conveyor belt ----------

function conveyor() {
  const steps = [
    { name: '1. Warm surface current', text: 'Warm surface water flows from the tropics toward the poles, carrying heat. This is why places like Western Europe stay milder.' },
    { name: '2. Cooling and salting', text: 'Near the pole the water cools, and as sea ice forms the salt is left behind. The water becomes cold and salty, so it becomes very dense.' },
    { name: '3. Dense water sinks', text: 'The dense water sinks to the bottom. It carries dissolved oxygen and carbon from the surface down into the deep ocean.' },
    { name: '4. Deep flow', text: 'Cold deep water creeps back toward the tropics along the sea floor. One full loop takes about 1,000 years.' },
    { name: '5. Upwelling', text: 'Deep water rises back to the surface in other regions. It brings nutrients that were released by decomposing marine snow, so it supports lots of life.' },
  ];
  const status = info();
  const arrow = (d, color, extra = {}) => svg('path', { d, fill: 'none', stroke: color, 'stroke-width': 7, 'stroke-linecap': 'round', 'marker-end': 'url(#hy-arrow-conv)', ...extra });
  const groups = [
    svg('g', {}, arrow('M90,86 H410', '#e5484d'), label(250, 74, 'Warm surface water', { 'text-anchor': 'middle' })),
    svg('g', {}, svg('rect', { x: 430, y: 56, width: 90, height: 22, fill: '#fff', stroke: '#9bb3c7', rx: 4 }), label(475, 72, 'Sea ice', { 'text-anchor': 'middle', 'font-size': 11 }), ...[0, 1, 2, 3, 4, 5].map((k) => svg('circle', { cx: 440 + (k % 3) * 28, cy: 96 + Math.floor(k / 3) * 20, r: 3, fill: '#fff' })), label(440, 150, 'Cold + salty = dense', { 'text-anchor': 'middle', 'font-size': 11 })),
    svg('g', {}, arrow('M480,160 V228', '#0b3d7a'), label(496, 200, 'Sinks', { 'text-anchor': 'start' })),
    svg('g', {}, arrow('M470,240 H110', '#2f6fb5'), label(290, 262, 'Cold deep water', { 'text-anchor': 'middle', fill: '#fff' })),
    svg('g', {}, arrow('M80,230 V110', '#3aa876'), label(100, 170, 'Upwelling', { 'text-anchor': 'start' }), ...[0, 1, 2, 3].map((k) => svg('circle', { cx: 60 + (k % 2) * 40, cy: 140 + k * 18, r: 3, fill: '#f6c744' }))),
  ];
  const bar = chips(
    steps.map((x) => x.name),
    0,
    (i) => select(i),
  );
  function select(i) {
    groups.forEach((g, k) => g.setAttribute('class', `hy-part${k === i ? ' on' : ''}`));
    status.replaceChildren(h('strong', {}, `${steps[i].name}: `), steps[i].text);
    bar.draw(i);
  }
  const el = panel(
    'Cross-section of the ocean showing the global conveyor belt from the tropics to the pole and back',
    scene(
      290,
      arrowDefs('hy-arrow-conv', INK, 2.5),
      svg('defs', {}, svg('linearGradient', { id: 'hy-conv-grad', x1: 0, y1: 0, x2: 1, y2: 0 }, svg('stop', { offset: '0%', 'stop-color': '#9be0ea' }), svg('stop', { offset: '100%', 'stop-color': '#4a90d9' }))),
      svg('rect', { width: W, height: 290, fill: '#fff' }),
      svg('rect', { x: 40, y: 56, width: 480, height: 210, fill: 'url(#hy-conv-grad)', stroke: INK, 'stroke-width': 2, rx: 6 }),
      label(48, 50, 'Tropics (warm)', { 'text-anchor': 'start', 'font-size': 11 }),
      label(512, 50, 'Pole (cold)', { 'text-anchor': 'end', 'font-size': 11 }),
      ...groups,
    ),
    bar.el,
    status,
  );
  select(0);
  return el;
}

// ---------- dissolved gases vs depth ----------

function gases() {
  const series = [
    { key: 'Oxygen', color: '#2f7de1', text: 'Oxygen is highest at the surface (air and photosynthesis) and drops with depth because nothing adds it and animals and decomposers use it up. It rises a little in very deep, cold water that sank from the poles.', pts: [[0, 90], [200, 85], [500, 45], [800, 20], [1500, 30], [3000, 40], [4000, 45]], tag: [3300, 'end', -10] },
    { key: 'Carbon dioxide', color: '#e5484d', text: 'Carbon dioxide increases with depth. Respiration and decomposition add it, and there is no photosynthesis below the sunlight zone to remove it.', pts: [[0, 20], [200, 30], [500, 55], [800, 75], [1500, 80], [3000, 85], [4000, 85]], tag: [3300, 'start', 10] },
    { key: 'Nitrogen', color: '#7a7f8a', text: 'Nitrogen gas stays about the same with depth. It is unreactive, so living things barely use it or make it.', pts: [[0, 60], [1000, 60], [4000, 62]], tag: [1800, 'start', 10] },
  ];
  const status = info();
  const view = svg('svg', { viewBox: `0 0 ${W} 330` });
  const x = (v) => 80 + (v / 100) * 440;
  const y = (d) => 30 + (d / 4000) * 270;
  const bar = chips(['Oxygen', 'Carbon dioxide', 'Nitrogen', 'All three'], 0, (i) => draw(i));

  function draw(i) {
    const shown = i === 3 ? series : [series[i]];
    const zones = [
      [0, 200, '#e0f2ff', 'Sunlight'],
      [200, 1000, '#c7e0f5', 'Twilight'],
      [1000, 4000, '#a9c6e3', 'Midnight'],
    ];
    view.replaceChildren(
      svg('rect', { width: W, height: 330, fill: '#fff' }),
      ...zones.map(([a, b, fill]) => svg('rect', { x: 80, y: y(a), width: 440, height: y(b) - y(a), fill })),
      ...zones.map(([a, b, , name]) => label(86, (y(a) + y(b)) / 2 + 4, name, { 'text-anchor': 'start', 'font-size': 11 })),
      svg('line', { x1: 80, y1: 30, x2: 80, y2: 300, stroke: INK, 'stroke-width': 2 }),
      svg('line', { x1: 80, y1: 300, x2: 520, y2: 300, stroke: INK, 'stroke-width': 2 }),
      ...[0, 1000, 2000, 3000, 4000].map((d) => svg('text', { x: 72, y: y(d) + 4, class: 'hy-label', 'text-anchor': 'end', 'font-size': 11 }, d.toLocaleString())),
      label(30, 14, 'Depth (m)', { 'text-anchor': 'start', 'font-size': 11 }),
      label(300, 322, 'Amount dissolved (relative, illustrative)', { 'text-anchor': 'middle', 'font-size': 11 }),
      ...shown.map((g) =>
        svg(
          'g',
          {},
          svg('polyline', { points: g.pts.map(([d, v]) => `${x(v)},${y(d)}`).join(' '), fill: 'none', stroke: g.color, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }),
          svg('text', { x: x(g.pts.find(([d]) => d >= g.tag[0])?.[1] ?? g.pts[g.pts.length - 1][1]) + g.tag[2], y: y(g.tag[0]), class: 'hy-label', 'text-anchor': g.tag[1], style: `fill:${g.color}` }, g.key),
        ),
      ),
    );
    status.replaceChildren(...(i === 3 ? [h('strong', {}, 'Down deep: '), 'oxygen goes down, carbon dioxide goes up, nitrogen stays about the same.'] : [h('strong', {}, `${series[i].key}: `), series[i].text]));
    bar.draw(i);
  }
  const el = panel('Graph of dissolved oxygen, carbon dioxide and nitrogen against ocean depth', view, bar.el, status);
  draw(0);
  return el;
}

// ---------- temperature, decomposition and dissolved oxygen ----------

function tempDo() {
  const table = [[0, 14.6], [5, 12.8], [10, 11.3], [15, 10.1], [20, 9.1], [25, 8.3], [30, 7.6], [35, 7.1]];
  const saturation = (t) => {
    const k = Math.min(table.length - 2, Math.floor(t / 5));
    const [t0, d0] = table[k];
    const [t1, d1] = table[k + 1];
    return d0 + ((t - t0) / (t1 - t0)) * (d1 - d0);
  };
  const state = { salty: false };
  const temp = h('input', { type: 'range', min: 0, max: 35, value: 10, class: 'hy-range', 'aria-label': 'Water temperature' });
  const decay = h('input', { type: 'range', min: 0, max: 100, value: 0, class: 'hy-range', 'aria-label': 'Amount of decomposing algae' });
  const tempOut = h('b', {});
  const decayOut = h('b', {});
  const status = info();
  const view = svg('svg', { viewBox: `0 0 ${W} 258` });
  const bar = chips(['Fresh water', 'Salt water'], 0, (i) => {
    state.salty = i === 1;
    update();
  });
  const fish = (x, y, alive) =>
    svg(
      'g',
      { transform: alive ? `translate(${x},${y})` : `translate(${x},${y}) scale(1,-1)` },
      svg('ellipse', { rx: 16, ry: 8, fill: alive ? '#ff9f4a' : '#aab2bd' }),
      svg('polygon', { points: '14,0 26,-8 26,8', fill: alive ? '#ff9f4a' : '#aab2bd' }),
      alive ? svg('circle', { cx: -8, cy: -2, r: 2, fill: INK }) : svg('path', { d: 'M-11,-5 l6,6 M-5,-5 l-6,6', stroke: INK, 'stroke-width': 1.5 }),
    );
  function update() {
    const t = Number(temp.value);
    const d = Number(decay.value);
    const sat = saturation(t) * (state.salty ? 0.8 : 1);
    const doNow = Math.max(0, sat - d * 0.08);
    tempOut.textContent = `${t} °C`;
    decayOut.textContent = `${d}%`;
    const alive = doNow >= 5 ? 3 : doNow >= 3 ? 2 : 0;
    const scale = (v) => 210 - (Math.min(v, 15) / 15) * 170;
    view.replaceChildren(
      svg('rect', { width: W, height: 258, fill: '#fff' }),
      svg('rect', { x: 30, y: 40, width: 320, height: 175, fill: d > 40 ? '#5aa07f' : '#8fd3f4', stroke: INK, 'stroke-width': 2, rx: 6 }),
      d > 0 && svg('rect', { x: 30, y: 40, width: 320, height: 16, fill: '#5fbf4a', opacity: Math.min(1, d / 60), rx: 6 }),
      ...[0, 1, 2].map((k) => (k < alive ? fish(110 + k * 80, 130 + (k % 2) * 30, true) : fish(110 + k * 80, 70, false))),
      label(190, 30, `${t} °C ${state.salty ? 'salt' : 'fresh'} water`, { 'text-anchor': 'middle' }),
      svg('rect', { x: 420, y: 40, width: 40, height: 170, fill: '#f3f3f6', stroke: INK, 'stroke-width': 2 }),
      svg('rect', { x: 420, y: scale(doNow), width: 40, height: 210 - scale(doNow), fill: doNow >= 5 ? '#3aa876' : doNow >= 3 ? '#f2b01e' : '#e5484d', class: 'hy-bar' }),
      svg('line', { x1: 410, y1: scale(5), x2: 520, y2: scale(5), stroke: '#b82c45', 'stroke-width': 2, 'stroke-dasharray': '5 4' }),
      label(470, scale(5) - 6, 'Fish need about 5+', { 'text-anchor': 'middle', 'font-size': 11 }),
      label(440, 232, 'Dissolved oxygen', { 'text-anchor': 'middle', 'font-size': 11 }),
      label(440, 248, `${doNow.toFixed(1)} mg/L`, { 'text-anchor': 'middle', 'font-size': 13 }),
    );
    const verdict = doNow >= 5 ? 'Enough oxygen for most fish.' : doNow >= 3 ? 'Fish are stressed.' : 'Too little oxygen: fish die.';
    status.replaceChildren(h('strong', {}, `${doNow.toFixed(1)} mg/L. `), `${verdict} Warmer water and salt water hold less dissolved oxygen, and decomposing algae use it up.`);
    bar.draw(state.salty ? 1 : 0);
  }
  temp.addEventListener('input', update);
  decay.addEventListener('input', update);
  const el = panel(
    'Fish tank and oxygen meter that respond to water temperature, salinity and decomposing algae',
    view,
    bar.el,
    h('label', { class: 'hy-slider' }, h('span', {}, 'Temperature'), temp, tempOut),
    h('label', { class: 'hy-slider' }, h('span', {}, 'Decomposing algae'), decay, decayOut),
    status,
  );
  update();
  return el;
}

// ---------- point and non-point sources ----------

function sources() {
  const items = [
    { name: 'Factory pipe', kind: 'Point source', text: 'One identifiable pipe discharges wastewater into the river. It can be permitted and monitored.', arrows: [[90, 112, 90, 176]], shape: [svg('rect', { x: 60, y: 62, width: 60, height: 50, fill: '#8d8d9a' }), svg('rect', { x: 70, y: 40, width: 10, height: 24, fill: '#6b6b78' })], at: [90, 56] },
    { name: 'Sewage plant outfall', kind: 'Point source', text: 'Treated wastewater leaves the plant through a single outfall pipe, so it is a point source and needs a permit.', arrows: [[470, 112, 470, 176]], shape: [svg('rect', { x: 440, y: 72, width: 60, height: 40, fill: '#8aa0b8' }), svg('circle', { cx: 455, cy: 92, r: 9, fill: '#5d7a96' })], at: [470, 66] },
    { name: 'Farm fields', kind: 'Non-point source', text: 'Fertilizer and soil wash off the whole field with rain. There is no single pipe, so it is a non-point source.', arrows: [[190, 116, 196, 176], [225, 116, 228, 176], [260, 116, 258, 176], [292, 116, 290, 176]], shape: [svg('rect', { x: 175, y: 50, width: 130, height: 62, fill: '#a5c96a' }), ...[0, 1, 2, 3].map((k) => svg('line', { x1: 175, y1: 62 + k * 15, x2: 305, y2: 62 + k * 15, stroke: '#7e9f48', 'stroke-width': 3 }))], at: [240, 44] },
    { name: 'Parking lot and road', kind: 'Non-point source', text: 'Rain washes oil, trash and heat from the pavement into storm drains and streams from all over the lot.', arrows: [[335, 224, 335, 198], [365, 224, 365, 198], [395, 224, 395, 198]], shape: [svg('rect', { x: 320, y: 226, width: 100, height: 46, fill: '#6f6f78' }), svg('line', { x1: 330, y1: 249, x2: 410, y2: 249, stroke: '#fff', 'stroke-dasharray': '8 6', 'stroke-width': 2 })], at: [370, 288] },
    { name: 'Lawns and pet waste', kind: 'Non-point source', text: 'Lawn chemicals and pet waste are washed off many yards at once by rain, so no single source can be pointed to.', arrows: [[50, 224, 50, 198], [85, 224, 85, 198], [120, 224, 120, 198]], shape: [svg('rect', { x: 30, y: 226, width: 110, height: 46, fill: '#a5c96a' }), svg('polygon', { points: '50,244 70,226 90,244', fill: '#a34a3a' }), svg('rect', { x: 52, y: 244, width: 36, height: 26, fill: '#e8d9c0' })], at: [85, 288] },
    { name: 'Construction site', kind: 'Non-point source', text: 'Bare soil erodes when it rains and muddy runoff makes the river more turbid. It is spread over the whole site.', arrows: [[200, 224, 200, 198], [230, 224, 230, 198], [260, 224, 260, 198]], shape: [svg('rect', { x: 180, y: 226, width: 100, height: 46, fill: '#b98c5a' }), svg('polygon', { points: '215,226 240,210 265,226', fill: '#9b6b4f' })], at: [230, 288] },
  ];
  const status = info();
  const arrowDef = arrowDefs('hy-arrow-src', '#b82c45', 3);
  const groups = items.map((it) =>
    svg(
      'g',
      {},
      ...it.shape,
      ...it.arrows.map(([x1, y1, x2, y2]) => svg('path', { d: `M${x1},${y1} L${x2},${y2}`, stroke: '#b82c45', 'stroke-width': it.kind === 'Point source' ? 6 : 3, 'stroke-dasharray': it.kind === 'Point source' ? '0' : '5 4', 'marker-end': 'url(#hy-arrow-src)' })),
      label(it.at[0], it.at[1], it.name, { 'text-anchor': 'middle', 'font-size': 11 }),
    ),
  );
  const bar = chips(
    items.map((i) => i.name),
    0,
    (i) => select(i),
  );
  function select(i) {
    groups.forEach((g, k) => g.setAttribute('class', `hy-part${k === i ? ' on' : ''}`));
    status.replaceChildren(h('strong', {}, `${items[i].kind}: `), items[i].text);
    bar.draw(i);
  }
  const el = panel(
    'Map of a river with a factory, a sewage plant, farm fields, a parking lot, lawns and a construction site beside it',
    scene(
      300,
      arrowDef,
      svg('rect', { width: W, height: 300, fill: '#d9edc9' }),
      svg('path', { d: 'M0,190 C120,170 200,210 300,188 C400,166 480,200 560,184', fill: 'none', stroke: '#4a90d9', 'stroke-width': 26, 'stroke-linecap': 'round' }),
      label(540, 168, 'River', { 'text-anchor': 'end' }),
      ...groups,
    ),
    bar.el,
    status,
  );
  select(0);
  return el;
}

export function renderHydro(visual) {
  switch (visual.type) {
    case 'watercycle':
      return waterCycle();
    case 'watertable':
      return waterTable();
    case 'density':
      return density();
    case 'oceanzones':
      return oceanZones();
    case 'coriolis':
      return coriolis();
    case 'eutrophication':
      return eutrophication();
    case 'phscale':
      return phScale();
    case 'treatment':
      return treatment();
    case 'aquifer':
      return aquifer();
    case 'conveyor':
      return conveyor();
    case 'gases':
      return gases();
    case 'tempdo':
      return tempDo();
    case 'sources':
      return sources();
    default:
      return null;
  }
}
