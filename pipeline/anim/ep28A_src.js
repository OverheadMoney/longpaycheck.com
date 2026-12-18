// Native vertical short A (1080x1920): "$1,000,000 IRA. Pay $97,506 now or $183,150 later." Ep28 cut 0–22.6.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 22.6]];
const L = Lmap(CUTS);
const VDUR = 22.6;
const VSOURCES = [[0, VDUR, 'Stated example: couple 66, $1,000,000 IRA; 9 conversions to the top of 12% vs 22% later']];
const VCUES = [[L(K.v97), 'pop'], [L(K.v183), 'pop'], [L(K.v85), 'whoosh']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFB347', .10, {squash: .6});
  s += T(540, 520, 'THE TAX BILL INSIDE', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.open), .5))});
  s += T(540, 650, '$1,000,000', {font: 'anton', size: 140, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.open), .4))});
  s += T(540, 705, 'IN A TRADITIONAL IRA', {size: 18, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.open) + .4, .5))});
  s += T(540, 820, 'PAY IT THIS YEAR', {size: 18, ls: 4, fill: '#7CD9A5', anchor: 'middle', weight: 900, op: ease(P(t, L(K.now), .5))});
  s += T(540, 940, fmK(countTo(t, L(K.v97), 97506)), {font: 'anton', size: 130, fill: '#7CD9A5', anchor: 'middle', op: ease(P(t, L(K.v97), .4))});
  s += T(540, 1040, 'WAIT FOR THE GOVERNMENT', {size: 18, ls: 4, fill: C.block, anchor: 'middle', weight: 900, op: ease(P(t, L(K.later), .5))});
  s += T(540, 1160, fmK(countTo(t, L(K.v183), 183150)), {font: 'anton', size: 130, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.v183), .4))});
  const k = ease(P(t, L(K.v85), .5));
  s += G(R(0, 0, 820, 150, {fill: C.gold, rx: 14}) + T(410, 72, '$85,644 APART', {font: 'anton', size: 66, fill: C.navy, anchor: 'middle'}) + T(410, 120, t >= L(K.months) ? '17 MONTHS OF A $5,000 PAYCHECK' : 'SAME MONEY · SAME ACCOUNT', {size: 17, ls: 3, fill: C.navy, anchor: 'middle', weight: 900}), {x: 130, y: 1240 + 30 * (1 - k), op: k});
  return s;
}
