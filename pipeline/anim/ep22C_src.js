// Native vertical short C (1080x1920): "One check in year 10. $160,358 of tax." Ep22 cut 183.18–205.7. Loop seam: opens on the bars, closes on the red number.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[183.18, 205.7]];
const L = Lmap(CUTS);
const VDUR = 22.9;
const VSOURCES = [[0, VDUR, '2027 joint brackets on $120,000; $500,000 IRA at 5%; minimums 1–9, rest in year 10']];
const VCUES = [[L(K.lump), 'whoosh'], [L(K.v566), 'pop'], [L(K.b22), 'tick'], [L(K.b24), 'tick'], [L(K.b32), 'tick'], [L(K.b35), 'tick'], [L(K.v160358), 'whoosh']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  s += T(540, 400, 'MINIMUMS YEARS 1–9, THE REST IN YEAR 10', {size: 22, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.lump), .4))});
  s += G(bars(WA, .9 + ease(P(t, L(K.lump), .5)) * .1, {x: 0, y: 0, scale: 0.00062, labels: 'ends9', col: i => i === 9 ? C.block : C.gold}), {x: 60, y: 820});
  s += G(ladder(P(t, L(K.climbs) - .3, .5), ease(P(t, L(K.b22), .3)) + ease(P(t, L(K.b24), .3)) + ease(P(t, L(K.b32), .3)) + ease(P(t, L(K.b35), .3)), {x: 0, y: 0}), {x: 120, y: 930, s: .8});
  s += G(pill(0, 0, 'on top of $120,000', {size: 28}), {x: 520, y: 1000, op: ease(P(t, L(K.climbs), .5))});
  s += T(540, 1290, 'FEDERAL TAX · THAT ONE CHECK', {size: 24, ls: 5, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.fedtax), .5))});
  const v = countTo(t, L(K.v160358), 160358, 1.2);
  if (v > 0) s += T(540, 1405, fmK(v), {font: 'anton', size: 120, fill: C.block, anchor: 'middle', op: P(t, L(K.v160358), .2)});
  return s;
}
