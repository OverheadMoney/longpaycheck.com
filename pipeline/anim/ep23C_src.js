// Native vertical short C (1080x1920): "$40,000 from an IRA costs $51,282." Ep23 cut 212.9–232.4. Loop seam: opens on the savings card, closes on the red number.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[212.9, 232.4]];
const L = Lmap(CUTS);
const VDUR = 19.9;
const VSOURCES = [[0, VDUR, 'Computed: $40,000 ÷ (1 − 0.22) at the 2027 22% bracket; federal only, example']];
const VCUES = [[L(K.savings), 'pop'], [L(K.costs40), 'pop'], [L(K.ira), 'whoosh'], [L(K.v51282), 'whoosh'], [L(K.eleven), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  s += T(540, 420, 'THE SAME $40,000 · TWO PRICES', {size: 22, ls: 5, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.savings), .4))});
  s += G(card('SAVINGS · CHECKING', [['Tax already paid', ''], ['Cost to hand over $40,000', '$40,000', 'green']], P(t, L(K.savings), .5), {x: 0, y: 0, w: 880}), {x: 100, y: 480});
  s += G(card('TRADITIONAL IRA · 22% BRACKET', [['Every dollar out is income', ''], ['Withdraw to net $40,000', '$51,282', 'red'], ['More than it was worth', '$11,282']], P(t, L(K.ira), .5), {x: 0, y: 0, w: 880}), {x: 100, y: 760});
  s += T(540, 1180, 'WITHDRAW', {size: 22, ls: 5, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v51282) - .3, .4))});
  const v = countTo(t, L(K.v51282), 51282, 1.0);
  if (v > 0) s += T(540, 1330, fmK(v), {font: 'anton', size: 140, fill: C.block, anchor: 'middle', op: P(t, L(K.v51282), .2)});
  s += T(540, 1400, 'TO HAND THE KIDS $40,000', {size: 24, ls: 4, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.eleven), .5))});
  return s;
}
