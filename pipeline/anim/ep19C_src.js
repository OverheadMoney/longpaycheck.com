// Native vertical short C (1080x1920): "$85,000 of gains for $1,710. The first dollars cost the most." Ep19 cuts 249.25–258.9 + 261.5–271.9. Loop seam: the gain chart.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[249.25, 258.9], [261.5, 271.9]];
const L = Lmap(CUTS);
const VDUR = 20.55;
const VSOURCES = [[0, VDUR, 'Computed · 0% rate to $102,100 taxable income (Rev. Proc. 2026-35) · §86 caps at 85%']];
const VCUES = [[.1, 'pop'], [L(K.v85000), 'tick-train', 1.0], [L(K.fifteen), 'pop'], [9.65, 'whoosh'], [L(K.first20) + .6, 'pop'], [L(K.next65) + .6, 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tA = 9.65;
  s += T(540, 560, 'THE SAME COUPLE · GAIN SOLD', {size: 28, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, 0, .4))});
  s += G(gainChart([[0, 0, 1], [20000, 1035, 1, '$1,035'], [40000, 1710, 1, '$1,710'], [85000, 1710, P(t, L(K.v85000), .8), '$1,710'], [100000, 3960, P(t, L(K.fifteen), .8), '15%']]), {x: 110, y: 980, s: .95, op: ease(P(t, .2, .5))});
  if (t < tA - .05) {
    s += T(540, 1120, 'the room runs out at', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.room), .5))});
    s += T(540, 1270, fm(countTo(t, L(K.v85000), 85000, 1.0)), {font: 'anton', size: 170, fill: C.cream, anchor: 'middle', op: P(t, L(K.v85000), .2)});
    s += T(540, 1340, 'OF GAIN · TAX $1,710', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.touches), .4))});
    s += T(540, 1420, 'the next dollar: 15%', {size: 30, fill: C.block, anchor: 'middle', weight: 900, op: ease(P(t, L(K.fifteen), .4))});
  } else {
    s += T(540, 1120, 'THE SHAPE IS BACKWARDS', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tA, .4))});
    s += T(120, 1220, 'first $20,000 of gain', {size: 32, fill: C.cream, weight: 800, op: ease(P(t, L(K.first20), .5))}) + T(960, 1226, '$1,035', {font: 'anton', size: 64, fill: C.block, anchor: 'end', op: ease(P(t, L(K.first20) + .6, .4))});
    s += T(120, 1320, 'next $65,000 of gain', {size: 32, fill: C.cream, weight: 800, op: ease(P(t, L(K.next65), .5))}) + T(960, 1326, '$675', {font: 'anton', size: 64, fill: '#7CD9A5', anchor: 'end', op: ease(P(t, L(K.next65) + .6, .4))});
    s += G(pill(0, 0, 'the expensive dollars are the first ones', {size: 30, fill: C.gold, ink: C.navy, w: 840}), {x: 120, y: 1390, op: ease(P(t, L(K.expensive), .4))});
  }
  return s;
}
