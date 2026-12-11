// Native vertical short A (1080x1920): "$200 a day. First 90 days: $0." Ep26 cut 0–11.0 + 67.62–80.6.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 11.0], [67.62, 80.6]];
const L = Lmap(CUTS);
const VDUR = 24.0;
const VSOURCES = [[0, VDUR, 'CareScout 2025: private room $355/day median. Policy ($200/day, 90-day wait) is an example']];
const VCUES = [[L(K.v355), 'pop'], [L(K.zero), 'whoosh'], [L(K.v31950), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .10, {squash: .6});
  const a = t < L(K.privroom) - .2;
  if (a) {
    s += T(540, 520, 'THE LONG-TERM-CARE POLICY', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.open), .5))});
    s += T(540, 600, 'POLICY PAYS', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.open), .5))});
    s += T(540, 760, '$200', {font: 'anton', size: 150, fill: '#7CD9A5', anchor: 'middle', op: ease(P(t, L(K.open) + .3, .4))});
    s += T(540, 830, 'ROOM COSTS', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v355), .5))});
    s += T(540, 980, '$355', {font: 'anton', size: 150, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.v355) + .3, .4))});
    s += T(540, 1090, 'FIRST 90 DAYS, POLICY PAYS', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.ninety), .5))});
    s += T(540, 1370, '$0', {font: 'anton', size: 260, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.zero), .4))});
  } else {
    const k = ease(P(t, L(K.privroom), .5));
    s += T(540, 520, 'THE 90-DAY WAIT · PRIVATE ROOM', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: k});
    s += calendar(145, 560, Math.round(90 * ease(P(t, L(K.median355), 2.2))), k, {head: 'ELIMINATION PERIOD · 90 DAYS · YOU PAY'});
    s += T(540, 1040, 'OUT OF SAVINGS', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v31950), .5))});
    s += T(540, 1200, fmK(countTo(t, L(K.v31950), 31950)), {font: 'anton', size: 170, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.v31950), .4))});
    s += T(540, 1260, '90 × $355 · BEFORE THE POLICY PAYS A DOLLAR', {size: 18, ls: 3, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.outsavings), .5))});
  }
  return s;
}
