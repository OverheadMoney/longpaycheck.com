// Native vertical short B (1080x1920): "Give over $20,000? The gift tax is $0." Ep23 cut 40.24–64.3. Loop seam: opens on the myth line, closes on the $0 card.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[40.24, 64.3]];
const L = Lmap(CUTS);
const VDUR = 24.5;
const VSOURCES = [[0, VDUR, 'IRS Rev. Proc. 2026-35 (2027: $20,000 per donee, $15,480,000 lifetime); Form 709 instructions']];
const VCUES = [[L(K.think), 'pop'], [L(K.rule), 'whoosh'], [L(K.v20k), 'pop'], [L(K.couple), 'pop'], [L(K.over), 'whoosh']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tk = ease(P(t, L(K.think), .5)), rk = ease(P(t, L(K.rule), .5));
  s += T(540, 420, 'WHAT PEOPLE THINK', {size: 22, ls: 5, fill: C.gold, anchor: 'middle', weight: 900, op: tk});
  s += T(540, 480, '“over the limit, you pay gift tax”', {size: 36, fill: C.cream, anchor: 'middle', weight: 700, op: tk});
  s += R(540 - 330 * rk, 468, 660 * rk, 8, {fill: C.block, rx: 4, op: .9});
  s += G(card('2027 ANNUAL EXCLUSION · REV. PROC. 2026-35', [['Per person you give to', '$20,000'], ['From a married couple', '$40,000', 'gold'], ['Form needed', 'none']], P(t, L(K.v20k), .5), {x: 0, y: 0, w: 880}), {x: 100, y: 560});
  s += G(card('GO OVER IT · FORM 709', [['Gift tax due', '$0', 'green'], ['Comes off your lifetime exemption', ''], ['2027 lifetime exemption, per person', '$15,480,000']], P(t, L(K.over), .5), {x: 0, y: 0, w: 880}), {x: 100, y: 900});
  s += G(stamp(0, 0, 'A TALLY, NOT A BILL', ease(P(t, L(K.over) + 1.2, .5)), {size: 36, w: 480, r: -6, fill: '#7CD9A5'}), {x: 540, y: 1300});
  return s;
}
