// Native vertical short B (1080x1920): "$355 − $200. $56,575 a year." Ep26 cut 113.82–131.9.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[113.82, 131.9]];
const L = Lmap(CUTS);
const VDUR = 18.1;
const VSOURCES = [[0, VDUR, 'Computed: $355 − $200 = $155/day; $4,715/month; $56,575/year. CareScout 2025 median']];
const VCUES = [[L(K.ex200), 'pop'], [L(K.room355), 'pop'], [L(K.gap155), 'whoosh'], [L(K.gapyr), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .10, {squash: .6});
  s += T(540, 520, 'THE DAILY MAXIMUM', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.dailymax), .5))});
  s += vbar(260, 1000, 240, '#7CD9A5', 'POLICY PAYS', '$200', P(t, L(K.ex200), .8));
  s += vbar(500, 1000, 426, C.block, 'ROOM COSTS', '$355', P(t, L(K.room355), .8));
  s += R(720, 1000 - 426, 4, 186, {fill: C.gold, op: ease(P(t, L(K.gap155), .5))});
  s += T(745, 1000 - 426 + 50, 'the gap', {size: 18, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, L(K.gap155), .5))});
  s += T(745, 1000 - 426 + 120, '$155', {font: 'anton', size: 72, fill: C.gold, op: ease(P(t, L(K.gap155), .5))});
  s += T(745, 1000 - 426 + 160, 'A DAY', {size: 18, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, L(K.gap155), .5))});
  s += card('FROM SAVINGS · WITH THE POLICY PAYING', [['A day', '$155'], ['A month', t >= L(K.gapmo) ? '$4,715' : ''], ['A year', t >= L(K.gapyr) ? '$56,575' : '', t >= L(K.gapyr) ? 'red' : null]], P(t, L(K.gapmo), .5), {x: 100, y: 1090, w: 880});
  return s;
}
