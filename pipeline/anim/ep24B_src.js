// Native vertical short B (1080x1920): "Same returns. Same $2,667,846." Ep24 cut 76.8–99.0. Loop seam: opens on the empty rows, closes on SAME TO THE DOLLAR.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[76.8, 99.0]];
const L = Lmap(CUTS);
const VDUR = 22.7;
const VSOURCES = [[0, VDUR, '$500,000 × 1.07^29 × 0.75 = $2,667,846 in any order. No withdrawals. Stated assumptions']];
const VCUES = [[L(K.dealfirst), 'tick'], [L(K.same), 'whoosh'], [L(K.todollar), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#7CD9A5', .08, {squash: .6});
  s += T(540, 540, 'no withdrawals', {size: 22, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.nodraw), .4))});
  const rows = [[1, 'BAD YEAR FIRST', 0], [10, 'BAD YEAR TENTH', .5], [30, 'BAD YEAR LAST', 1.0]];
  rows.forEach(([rp, lab, d], i) => {
    const y = 600 + i * 240, t0 = L(K.dealfirst) + d;
    s += T(100, y - 14, lab, {size: 16, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, t0, .4))});
    for (let j = 0; j < 30; j++) s += ycard(j + 1, j + 1 === rp ? 'red' : 'green', P(t, t0 + j * .04, .3), {x: 100 + j * 30, y, w: 26, h: 38});
    const v = countTo(t, L(K.same) + d * .4, 2667846, 1.2);
    s += T(540, y + 125, fmK(v), {font: 'anton', size: 72, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.same) + d * .4, .3))});
  });
  s += G(stamp(0, 0, 'SAME · TO THE DOLLAR', ease(P(t, L(K.todollar), .5)), {size: 60, w: 880, r: -4, fill: '#7CD9A5'}), {x: 540, y: 1360});
  return s;
}
