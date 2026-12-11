// Native vertical short C (1080x1920): "Keep it: 92. Lapse: 84." Ep26 cut 268.86–278.4 + 288.82–296.6.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[268.86, 278.4], [288.82, 296.6]];
const L = Lmap(CUTS);
const VDUR = 17.3;
const VSOURCES = [[0, VDUR, 'Example: couple 78, $500,000; a 3-year stay at $355/day; survivor draws $2,500/mo +3%, 5%']];
const VCUES = [[L(K.v298k), 'pop'], [L(K.v92), 'tick'], [L(K.v79k), 'pop'], [L(K.v84), 'whoosh']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .10, {squash: .6});
  s += T(540, 520, 'THE SPOUSE AT HOME · $500,000 · ONE 3-YEAR STAY', {size: 18, ls: 3, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.keep), .5))});
  s += T(100, 640, 'KEEP THE POLICY · STAY TAKES $201,675', {size: 18, ls: 3, fill: '#7CD9A5', weight: 900, op: ease(P(t, L(K.keep), .5))});
  s += T(100, 720, '$298,325 left', {font: 'anton', size: 60, fill: C.cream, op: ease(P(t, L(K.v298k), .5))});
  s += porch('', 92.3, P(t, L(K.v92), 1.2), {x: 100, y: 760, w: 880, col: '#7CD9A5'});
  s += T(100, 960, 'LET IT LAPSE · STAY TAKES $420,675', {size: 18, ls: 3, fill: C.block, weight: 900, op: ease(P(t, L(K.lapse), .5))});
  s += T(100, 1040, '$79,325 left', {font: 'anton', size: 60, fill: C.cream, op: ease(P(t, L(K.v79k), .5))});
  s += porch('', 83.8, P(t, L(K.v84), 1.2), {x: 100, y: 1080, w: 880, col: C.block});
  s += T(540, 1300, '8 years, from three pages', {font: 'anton', size: 64, fill: C.gold, anchor: 'middle', op: ease(P(t, L(K.v84) + 1.4, .5))});
  return s;
}
