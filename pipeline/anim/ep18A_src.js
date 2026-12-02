// Native vertical short A (1080x1920): "$17,120 to get your own money back." Ep18 cuts 10.4–17.2 + 266.1–274.3 + 274.86–283.7. Loop seam: opens and closes on the $17,120 figure.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[10.4, 17.2], [266.1, 274.3], [274.86, 283.7]];
const L = Lmap(CUTS);
const VDUR = 24.34;
const VSOURCES = [[0, VDUR, 'Example contract: 8% charge in year two · SEC/NAIC indexed-annuity guides']];
const VCUES = [[.1, 'paper'], [L(K.v17120), 'tick-train', 1.2], [6.8, 'whoosh'], [L(K.free10), 'pop'], [L(K.v21400), 'tick-train', .8], [15.0, 'whoosh'], [L(K.v17120b), 'tick-train', 1.0]];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tA = 6.8, tB = 15.0;
  if (t < tA - .05) {
    s += G(contract({rows: [['Index crediting · annual cap', '7%', 0], ['Surrender charge period', '10 yrs', 0]], filler: 3, w: 640, h: 300}), {x: 220, y: 540, r: -2, op: ease(P(t, 0, .5))});
    s += T(540, 560 + 420, 'YOU NEED IT BACK · YEAR TWO', {size: 30, ls: 6, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, .4, .4))});
    const v = countTo(t, L(K.v17120), 17120, 1.2);
    if (v > 0) s += T(540, 1180, fm(v), {font: 'anton', size: 200, fill: C.gold, anchor: 'middle', op: P(t, L(K.v17120), .2)});
    s += T(540, 1260, 'STAYS WITH THE INSURER', {size: 40, ls: 8, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.stays), .4))});
  } else if (t < tB - .05) {
    s += T(540, 560, 'YEAR TWO · YOU NEED IT BACK', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tA, .4))});
    s += G(schedTable(P(t, tA, .6), 2, {hk: P(t, tA + .6, .5)}), {x: 90, y: 620, s: .78});
    s += T(540, 1010, 'balance', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, tA, .5))}) + T(990, 1014, '$214,000', {font: 'anton', size: 48, fill: C.cream, anchor: 'end', op: ease(P(t, tA, .5))});
    s += T(540, 1090, 'free 10%', {size: 30, fill: '#7CD9A5', weight: 800, op: ease(P(t, L(K.free10), .5))}) + T(990, 1094, fm(countTo(t, L(K.v21400), 21400, .8)), {font: 'anton', size: 48, fill: '#7CD9A5', anchor: 'end', op: ease(P(t, L(K.v21400), .3))});
    s += T(540, 1140, 'walks out clean', {size: 24, fill: '#7CD9A5', weight: 800, op: ease(P(t, L(K.v21400) + .9, .5))});
  } else {
    s += T(540, 560, 'CASH IN THE WHOLE CONTRACT', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tB, .4))});
    s += T(540, 640, '8% × $214,000', {size: 40, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, tB + .6, .5))});
    const v = countTo(t, L(K.v17120b), 17120, 1.0);
    if (v > 0) s += T(540, 900, fm(v), {font: 'anton', size: 210, fill: C.block, anchor: 'middle', op: P(t, L(K.v17120b), .2)});
    s += T(540, 990, 'STAYS BEHIND', {size: 40, ls: 8, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v17120b) + 1.0, .4))});
    s += G(pill(0, 0, 'for wanting your own money', {size: 34, fill: C.block, ink: C.cream}), {x: 290, y: 1080, op: ease(P(t, L(K.forwanting), .4))});
    s += G(contract({rows: [['Index crediting · annual cap', '7%', 0], ['Surrender charge period', '10 yrs', 0]], filler: 3, w: 640, h: 300}), {x: 220, y: 1220, r: -2, s: .7, op: ease(P(t, tB + .2, .5))});
  }
  return s;
}
