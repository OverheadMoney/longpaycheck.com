// Native vertical short A (1080x1920): "$19,556 a year less. Same house." Ep17 cuts 7.92–14.5 + 0.0–7.4 + 15.2–19.9. Loop seam: opens and closes on the $19,556 figure.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[7.92, 14.5], [0.0, 7.4], [15.2, 19.9]];
const L = Lmap(CUTS);
const VDUR = 19.18;
const VSOURCES = [[0, VDUR, 'Computed · 2027 IRS figures (Rev. Proc. 2026-35) · SSA survivor rule']];
const VCUES = [[0.2, 'tick-train', 1.2], [6.58, 'whoosh'], [L(2.4), 'paper'], [L(K.fourx), 'pop'], [13.98, 'whoosh'], [L(K.oneperson), 'pop']];
function vrender(t) {
  let s = '';
  const t1 = 0.2, tA = 6.58, tB = 13.98;           // segment starts
  // segment 1: the figure
  const v = countTo(t, t1, 19556, 1.2);
  const seg1 = t < tA - .05;
  if (seg1 || t >= tB) {
    s += glow(540, 760, 700, '#FFD27A', .14, {squash: .5});
    s += T(540, 560, 'AN ORDINARY COUPLE', {size: 30, ls: 6, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, seg1 ? t1 - .3 : tB, .4))});
    const vv = seg1 ? v : 19556 * ease(P(t, tB, .2));
    if (vv > 0) s += T(540, 800, fm(vv), {font: 'anton', size: 200, fill: C.gold, anchor: 'middle'});
    s += T(540, 900, 'A YEAR LESS', {size: 46, ls: 8, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, seg1 ? t1 + 1.0 : tB + .2, .4))});
    if (!seg1) {
      [['same mortgage', K.same], ['same property tax', K.same + .7], ['same heating bill', K.same + 1.5], ['one person', K.oneperson]].forEach(([tx, ts], i) => {
        s += G(pill(0, 0, tx, {size: 34, fill: i === 3 ? C.block : C.cream, ink: i === 3 ? C.cream : C.ink, w: 520}), {x: 280, y: 1010 + i * 100, op: ease(P(t, L(ts), .4))});
      });
    } else {
      s += G(house(ease(P(t, t1 + 1.6, .6)), {lit: .25, lit2: .25}), {x: 330, y: 1400, s: .75});
      s += T(540, 1440, 'SAME HOUSE', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, t1 + 2.0, .4))});
    }
  } else {
    // segment 2: two checks, one stops, tax bill ×4
    const k1 = ease(P(t, tA, .5)), k2 = ease(P(t, tA + .3, .5)), pull = ease(P(t, L(K.stops), .8));
    s += glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
    s += G(benefitCheck({who: 'ONE CHECK'}), {x: 100, y: 560 - 200 * (1 - k1), s: 1.1, r: -2, op: k1});
    s += G(benefitCheck({who: 'THE OTHER CHECK', cross: P(t, L(K.stops) + .2, .7), dim: pull}), {x: 460 - 120 * pull, y: 840 + 40 * pull, s: lerp(1.1, 1, pull), r: 2, op: k2});
    const tb = ease(P(t, L(K.taxbill), .5));
    s += G(R(0, 0, 440, 260, {fill: C.cream, rx: 10}) + R(0, 0, 440, 50, {fill: C.navy, rx: 10}) + R(0, 34, 440, 16, {fill: C.navy}) + T(24, 33, 'FEDERAL TAX · NEXT YEAR', {size: 17, ls: 3, fill: C.gold, weight: 900}) + R(28, 80, 260, 9, {fill: '#C9CDD3', rx: 4}) + R(28, 106, 200, 9, {fill: '#C9CDD3', rx: 4}) + R(28, 132, 320, 9, {fill: '#C9CDD3', rx: 4}) + R(28, 180, 384, 3, {fill: C.ink}) + T(412, 240, 'AMOUNT DUE', {size: 15, ls: 3, fill: C.dim, anchor: 'end', weight: 900}), {x: 320, y: 1150 + 40 * (1 - tb), r: -1.5, op: tb});
    s += stamp(540, 1300, '× 4', ease(P(t, L(K.fourx), .5)), {fill: C.block, size: 90, w: 300, r: -10});
  }
  return s;
}
