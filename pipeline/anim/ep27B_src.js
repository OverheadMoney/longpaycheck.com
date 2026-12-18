// Native vertical short B (1080x1920): "4%: lasts to 106. 5%: 95." Ep27 cut 166.5–181.0.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[166.5, 181.0]];
const L = Lmap(CUTS);
const VDUR = 14.5;
const VSOURCES = [[0, VDUR, 'Computed: $750,000, 5% growth, withdrawals rising 2.4%/yr; 4% start → 106, 5% start → 95']];
const VCUES = [[L(K.at4), 'pop'], [L(K.age106), 'pop'], [L(K.age95), 'whoosh']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFB347', .10, {squash: .6});
  s += T(540, 520, '$750,000 AT 67 · 5% GROWTH', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.at4), .5))});
  s += R(140, 1000, 2, 380, {fill: '#3B4D77'}) + R(140, 1380, 800, 2, {fill: '#3B4D77'});
  for (let a = 67; a <= 107; a += 10) s += T(140 + 800 * (a - 67) / 40, 1410, String(a), {size: 16, fill: '#9FB0D0', anchor: 'middle', weight: 800});
  s += curve(750000, .04, .05, .0243, null, 0, 140, 1380, 800, 380, ease(P(t, L(K.at4), 2.2)), '#7CD9A5');
  s += curve(750000, .05, .05, .0243, null, 0, 140, 1380, 800, 380, ease(P(t, L(K.at5), 2.0)), C.block);
  s += T(140, 640, '4% WITHDRAWALS', {size: 18, ls: 3, fill: '#7CD9A5', weight: 900, op: ease(P(t, L(K.at4), .5))});
  s += T(140, 760, 'to 106', {font: 'anton', size: 120, fill: '#7CD9A5', op: ease(P(t, L(K.age106), .4))});
  s += T(560, 640, '5% WITHDRAWALS', {size: 18, ls: 3, fill: C.block, weight: 900, op: ease(P(t, L(K.at5), .5))});
  s += T(560, 760, 'to 95', {font: 'anton', size: 120, fill: C.block, op: ease(P(t, L(K.age95), .4))});
  s += T(540, 900, 'one point = eleven years', {font: 'anton', size: 60, fill: C.gold, anchor: 'middle', op: ease(P(t, L(K.eleven), .5))});
  return s;
}
