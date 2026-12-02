// Native vertical short B (1080x1920): "$15,000 of dividends the annuity never saw." Ep18 cuts 111.6–118.9 + 194.1–207.2. Loop seam: opens and closes on the coupon tray.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[111.6, 118.9], [194.1, 207.2]];
const L = Lmap(CUTS);
const VDUR = 20.9;
const VSOURCES = [[0, VDUR, 'Source: SEC investor bulletin · index gains counted without dividends']];
const VCUES = [[.1, 'pop'], [L(K.nodiv), 'pop'], [7.3, 'whoosh'], [L(K.div5k), 'paper'], [L(K.div5k) + .35, 'paper'], [L(K.div5k) + .7, 'paper'], [L(K.v15000), 'tick-train', 1.0]];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tA = 7.3;
  if (t < tA - .05) {
    s += T(540, 560, 'THE INDEX IT TRACKS', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, 0, .4))});
    s += G(pill(0, 0, 'a price index', {size: 40, fill: C.cream}), {x: 360, y: 640, op: ease(P(t, L(K.price), .4))});
    s += T(540, 800, 'counts the stocks going up', {size: 34, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.price) + 1.2, .5))});
    s += T(540, 900, 'does not count the dividends', {size: 34, fill: C.block, anchor: 'middle', weight: 900, op: ease(P(t, L(K.nodiv), .5))});
    for (let i = 0; i < 3; i++) s += G(coupon('$5,000', P(t, L(K.nodiv) + .3 + i * .25, .5), {cross: P(t, L(K.nodiv) + 1.3 + i * .2, .5)}), {x: 440, y: 980 + i * 110, r: (i - 1) * 2});
  } else {
    s += T(540, 560, 'DIVIDENDS · 2.5% A YEAR', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tA, .4))});
    s += G(token(0, 0, '$200,000', true, P(t, tA + .3, .5)), {x: 540, y: 760, s: 2.0, op: 1 - ease(P(t, L(K.div5k) - .3, .4))});
    s += T(540, 860, 'those stocks paid dividends all three years', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, tA + .8, .5)) * (1 - ease(P(t, L(K.div5k) - .3, .4)))});
    s += T(540, 620, 'on $200,000 · about $5,000 a year', {size: 28, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.div5k), .5))});
    for (let i = 0; i < 3; i++) s += G(coupon('$5,000', P(t, L(K.div5k) + i * .35, .5)), {x: 440, y: 680 + i * 110, r: (i - 1) * 2});
    const v = countTo(t, L(K.v15000), 15000, 1.0);
    if (v > 0) s += T(540, 1180, fm(v), {font: 'anton', size: 200, fill: '#E0452E', anchor: 'middle', op: P(t, L(K.v15000), .2)});
    s += T(540, 1260, 'OVER THREE YEARS', {size: 34, ls: 6, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v15000) + 1.2, .4))});
    s += T(540, 1340, 'the index investor collected', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.v15000) + 2.6, .5))});
    s += G(pill(0, 0, 'the annuity never saw', {size: 36, fill: C.block, ink: C.cream}), {x: 300, y: 1380, op: ease(P(t, L(K.neversaw), .4))});
  }
  return s;
}
