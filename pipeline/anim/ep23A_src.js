// Native vertical short A (1080x1920): "$40,000 to the kids. Money ends at 88, not 90." Ep23 cut 0.0–14.1 + 15.74–20.0. Loop seam: opens on the envelopes, closes on EMPTY AT 83.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 14.1], [15.74, 20.0]];
const L = Lmap(CUTS);
const VDUR = 18.8;
const VSOURCES = [[0, VDUR, '$600,000 at 70, $3,000/mo rising 3%/yr, 5%; $40,000 gifts at 70, once or five years running']];
const VCUES = [[L(K.twenty), 'pop'], [L(K.ninety), 'whoosh'], [L(K.v88), 'whoosh'], [L(K.five), 'whoosh'], [L(K.v83), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const ok = ease(P(t, L(K.open), .7));
  s += T(540, 520, '$40,000', {font: 'anton', size: 110, fill: C.cream, anchor: 'middle', op: ok});
  s += T(540, 565, 'TO THE KIDS · THIS CHRISTMAS', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ok});
  s += giftEnv('$20,000', P(t, L(K.twenty), .6), {x: 220, y: 600, r: -4});
  s += giftEnv('$20,000', P(t, L(K.twenty) + .3, .6), {x: 560, y: 610, r: 3});
  s += runway('NO GIFT · SAVINGS LAST UNTIL', 90.7, P(t, L(K.ninety), 1.2), {x: 100, y: 960, w: 700});
  s += runway('ONE $40,000 GIFT', 88.9, P(t, L(K.v88), 1.2), {x: 100, y: 1100, w: 700, col: '#FFB347'});
  s += runway('FIVE CHRISTMASES IN A ROW', 83.4, P(t, L(K.five), 1.4), {x: 100, y: 1240, w: 700, col: C.block});
  s += T(540, 1430, 'EMPTY AT 83', {font: 'anton', size: 120, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.v83), .4))});
  return s;
}
