// Native vertical short A (1080x1920): "$750,000. 4% is $30,000. One bad year: 106 → 93." Ep27 cut 0–14.2.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 14.2]];
const L = Lmap(CUTS);
const VDUR = 14.2;
const VSOURCES = [[0, VDUR, 'Stated example: $750,000 at 67, 4% rising 2.4%/yr, 5% growth; one −20% first year']];
const VCUES = [[L(K.v30k), 'pop'], [L(K.badyear), 'whoosh'], [L(K.v93), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFB347', .10, {squash: .6});
  s += T(540, 520, 'THE FOUR PERCENT RULE', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.open), .5))});
  s += T(540, 660, '$750,000', {font: 'anton', size: 150, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.open), .4))});
  s += T(540, 720, 'SAVED', {size: 18, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.open) + .4, .5))});
  s += stub(140, 790, 'YEAR ONE · 4%', fmK(countTo(t, L(K.v30k), 30000)) + ' a year', P(t, L(K.v30k), .5), {w: 800, line: t >= L(K.v2500) ? '$2,500 A MONTH' : '', size: 64});
  s += T(540, 1080, 'ONE BAD FIRST YEAR · THE MONEY ENDS AT', {size: 18, ls: 3, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.badyear), .5))});
  s += T(330, 1280, '106', {font: 'anton', size: 190, fill: '#7CD9A5', anchor: 'middle', op: ease(P(t, L(K.v106), .4))});
  s += T(540, 1250, '→', {font: 'anton', size: 100, fill: C.gold, anchor: 'middle', op: ease(P(t, L(K.v93), .4))});
  s += T(760, 1280, '93', {font: 'anton', size: 190, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.v93), .4))});
  return s;
}
