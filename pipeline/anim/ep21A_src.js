// Native vertical short A (1080x1920): "$2,400 a month or $400,000? Empty at 85." Ep21 cut 0.0–19.9. Loop seam: opens on the two offers, closes on the survival bars.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 19.9]];
const L = Lmap(CUTS);
const VDUR = 20.3;
const VSOURCES = [[0, VDUR, 'Computed: $400,000 at $2,400/mo, 4% · SSA 2022 period life table · example offer']];
const VCUES = [[L(K.open) + .2, 'pop'], [L(K.or400), 'pop'], [L(K.draw), 'whoosh'], [L(K.zero85), 'tick-train', 1.0], [L(K.men42), 'pop'], [L(K.women54), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  s += offer('$2,400', 'a month · for life', 'THE PENSION', P(t, L(K.open), .6), {x: 320, y: 400});
  s += T(540, 700, 'or', {font: 'anton', size: 60, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.or400), .4))});
  s += offer('$400,000', 'today · one time', 'THE LUMP SUM', P(t, L(K.or400), .6), {x: 320, y: 740, hot: true});
  const dk = ease(P(t, L(K.draw), .5));
  s += T(540, 1050, 'DRAW $2,400 A MONTH · 4%', {size: 24, ls: 5, fill: C.gold, anchor: 'middle', weight: 900, op: dk});
  const dr = ease(P(t, L(K.draw) + .6, 2.2));
  s += R(120, 1070, 840, 54, {fill: '#2B3447', rx: 10, op: dk}) + R(120, 1070, 840 * (1 - dr), 54, {fill: C.gold, rx: 10, op: dk});
  s += T(120, 1160, 'AGE 65', {size: 20, ls: 4, fill: C.cream, weight: 900, op: dk}) + T(960, 1160, 'AGE 85', {size: 20, ls: 4, fill: C.block, anchor: 'end', weight: 900, op: ease(P(t, L(K.zero85), .4))});
  const z = countTo(t, L(K.zero85), 85, .8);
  if (z > 0) s += T(540, 1310, 'EMPTY AT ' + Math.round(z), {font: 'anton', size: 120, fill: C.block, anchor: 'middle', op: P(t, L(K.zero85), .2)});
  s += G(survBar('MEN · STILL ALIVE AT 85', 42, P(t, L(K.men42), .9), '#7CD9A5'), {x: 120, y: 1380, s: .9});
  s += G(survBar('WOMEN · STILL ALIVE AT 85', 54, P(t, L(K.women54), .9), '#7CD9A5'), {x: 120, y: 1470, s: .9});
  return s;
}
