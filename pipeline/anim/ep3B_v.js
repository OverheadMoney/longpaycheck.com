// Native vertical short (1080x1920): "Two caps. One winter." — Ep3 283.7–310.0. Times are short-local seconds.
// Safe zones: keep content x 70–930 (Shorts buttons sit on the right below y≈1050), nothing important below y≈1640.
if (typeof fm === 'undefined') { var fm = v => '$' + Math.round(v).toLocaleString('en-US'); var countTo = (t, t0, v, dur = 1.2) => v * ease(P(t, t0, dur)); }
const VDUR = 26.3;
function meter(x, y, w, h, fill, label, sub, o = {}) {
  let s = T(x + w / 2, y - 40, label, {size: 40, fill: o.labelCol || C.cream, anchor: 'middle', weight: 900, ls: 3, op: o.op ?? 1});
  s += R(x, y, w, h, {fill: 'none', stroke: C.cream, sw: 4, rx: 14, op: o.op ?? 1});
  const fh = (h - 16) * fill;
  s += R(x + 8, y + h - 8 - fh, w - 16, fh, {fill: o.col || C.gold, rx: 9, op: o.op ?? 1});
  if (sub) s += T(x + w / 2, y + h + 58, sub, {size: 30, fill: C.cream, anchor: 'middle', weight: 700, op: (o.op ?? 1) * .85});
  return s;
}
function vrender(t) {
  let s = '';
  // A: the number
  const aOp = 1 - ease(P(t, 3.6, .4));
  if (aOp > 0) {
    s += G(T(500, 0, fm(countTo(t, .05, 12250, 1.3)), {font: 'anton', size: 230, fill: C.gold, anchor: 'middle'}), {x: 0, y: 860, op: aOp});
    s += T(500, 960, 'in one bad year', {size: 54, fill: C.white, anchor: 'middle', weight: 800, op: aOp * ease(P(t, 1.8, .4))});
    s += T(500, 1040, '$9,850 care cap + $2,400 drug cap', {size: 34, fill: C.cream, anchor: 'middle', weight: 700, op: aOp * .8 * ease(P(t, 2.3, .4))});
  }
  // B: two meters through one winter
  const bOp = ease(P(t, 3.8, .5));
  if (bOp > 0) {
    const months = [['NOV', 160], ['DEC', 340], ['JAN', 600], ['FEB', 780]];
    months.forEach(([m, x], i) => { s += T(x, 545, m, {font: 'anton', size: 52, fill: C.cream, anchor: 'middle', op: bOp * ease(P(t, 9.7 + i * .25, .4))}); });
    const m1 = ease(P(t, 9.8, 2.6)), m2 = ease(P(t, 15.4, 3.6));
    s += meter(90, 670, 330, 620, m1, "THIS YEAR", 'full by Christmas', {op: bOp});
    s += meter(530, 670, 330, 620, m2, "NEXT YEAR", 'starts over Jan 1', {op: bOp});
    const jan = ease(P(t, 13.5, .4));
    s += R(472, 500, 8, 860, {fill: C.red, op: bOp * jan});
    s += T(476, 475, 'JAN 1: BACK TO ZERO', {size: 30, fill: C.red, anchor: 'middle', weight: 900, ls: 2, op: bOp * jan});
    // the payoff card
    const st = back(P(t, 21.95, .5));
    if (st > 0) {
      s += R(0, 420, 1080, 1080, {fill: '#0E1E3C', op: .72 * clamp(st)});
      s += G(R(-400, -120, 800, 240, {fill: C.red, rx: 14}) + T(0, 52, fm(24500), {font: 'anton', size: 150, fill: C.white, anchor: 'middle'}),
             {x: 476, y: 860, r: -3, s: lerp(1.35, 1, clamp(st)), op: clamp(st)});
      s += T(476, 1080, 'out of savings, in one winter', {size: 46, fill: C.white, anchor: 'middle', weight: 800, op: ease(P(t, 23.6, .4))});
    }
  }
  return s;
}
const VSOURCES = [[0.3, 3.6, 'Source: CMS 2027 limits (Apr 2026)'], [4.0, 26.3, 'Source: CMS 2027 limits · Long Paycheck calculation']];
const VCUES = [[0.05, 'tick-train', 1.3], [3.75, 'whoosh'], [9.75, 'whoosh'], [13.45, 'pop'], [15.4, 'paper'], [21.95, 'pop'], [22.0, 'whoosh']];
