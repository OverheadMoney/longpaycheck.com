// Native vertical short B (1080x1920): "$17,000 of Social Security, pulled in by a 0% sale." Ep19 cut 170.35–191.5. Loop seam: the formula card.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[170.35, 191.5]];
const L = Lmap(CUTS);
const VDUR = 21.65;
const VSOURCES = [[0, VDUR, 'Source: IRC §86 · 50% of benefits over $32,000, 85% over $44,000 (joint)']];
const VCUES = [[.1, 'paper'], [L(K.v71000), 'pop'], [L(K.jumps), 'tick-train', .8], [L(K.v28950), 'tick-train', .8], [L(K.v17000), 'tick-train', 1.0], [L(K.pulled), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const sale = ease(P(t, L(K.v71000), .8));
  s += T(540, 560, 'THE SOCIAL SECURITY FORMULA', {size: 28, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, 0, .4))});
  s += G(ssCard({other: sale > .5 ? '$50,000' : '$30,000', combined: sale > .5 ? '$71,000' : '$51,000', taxable: sale > .5 ? '$28,950' : '$11,950', hot: sale > .5 ? C.block : '#1E6B4E'}), {x: 80, y: 600, s: 1.48, op: ease(P(t, 0, .5))});
  s += T(540, 1040, 'the $20,000 gain goes in here too', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.but) + .8, .5)) * (1 - ease(P(t, L(K.v17000), .4)))});
  s += T(300, 1130, '$11,950', {font: 'anton', size: 70, fill: C.dim, anchor: 'middle', op: ease(P(t, L(K.jumps), .4))}) + T(540, 1120, '→', {font: 'anton', size: 70, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.jumps) + .4, .4))}) + T(790, 1130, fm(countTo(t, L(K.v28950), 28950, .8)), {font: 'anton', size: 70, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.v28950), .3))});
  s += T(540, 1180, 'of benefits counted as income', {size: 26, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.jumps) + .6, .5))});
  const v = countTo(t, L(K.v17000), 17000, 1.0);
  if (v > 0) s += T(540, 1360, fm(v), {font: 'anton', size: 190, fill: C.block, anchor: 'middle', op: P(t, L(K.v17000), .2)});
  s += T(540, 1430, 'OF SOCIAL SECURITY · PULLED ONTO THE RETURN', {size: 24, ls: 4, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.pulled), .4))});
  s += G(pill(0, 0, 'by a sale that was supposed to be free', {size: 28, fill: C.gold, ink: C.navy}), {x: 250, y: 1460, op: ease(P(t, L(K.pulled) + 1.3, .4))});
  return s;
}
