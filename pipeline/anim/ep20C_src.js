// Native vertical short C (1080x1920): "12 months away and it's due." Ep20 cuts 325.5–334.4 + 347.0–355.5. Loop seam: opens on the months strip, closes on the exit clock.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[325.5, 334.4], [347.0, 355.5]];
const L = Lmap(CUTS);
const VDUR = 17.8;
const VSOURCES = [[0, VDUR, '24 CFR 206.27 (12 consecutive months) · HUD “Inheriting a Home…” (30 days, 90-day extensions)']];
const VCUES = [[L(K.c3), 'pop'], [L(K.away), 'pop'], [L(K.away) + 1.2, 'pop'], [8.9, 'whoosh'], [L(K.c5), 'pop'], [L(K.thirty), 'tick-train', .6]];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tC = 8.9;
  if (t < tC - .05) {
    s += dueCard(3, 'TWELVE MONTHS', ['away 12 consecutive', 'months (a nursing home)', '→ the loan is due'], P(t, L(K.c3), .6), {x: 270, y: 420, hot: true, s: 1.8});
    const aw = ease(P(t, L(K.away), .5));
    s += T(540, 860, 'MONTHS AWAY', {size: 26, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: aw});
    for (let i = 0; i < 12; i++) { const hot = i === 11 ? ease(P(t, L(K.away) + 1.2, .5)) : 0; s += G(R(0, 0, 130, 130, {fill: hot > 0 ? C.block : '#2B3447', rx: 14}) + T(65, 86, String(i + 1), {font: 'anton', size: 56, fill: C.cream, anchor: 'middle'}), {x: 120 + (i % 4) * 215, y: 900 + Math.floor(i / 4) * 150, op: aw}); }
    s += T(540, 1425, 'the loan becomes due', {font: 'anton', size: 84, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.away) + 1.6, .5))});
  } else {
    s += dueCard(5, 'THE EXIT', ['last borrower dies →', 'due within 30 days', '90-day extensions, a clock'], ease(P(t, tC, .5)), {x: 270, y: 420, hot: true, s: 1.8});
    const ex = ease(P(t, L(K.thirty), .5));
    s += T(540, 900, 'THE EXIT CLOCK', {size: 26, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ex});
    s += R(120, 960, 840, 10, {fill: '#2B3447', rx: 5, op: ex});
    [[0, 'notice', L(K.thirty)], [240, '30 days · due', L(K.thirty) + .4], [480, '+90', L(K.thirty) + 1.6], [640, '+90', L(K.thirty) + 2.0], [840, 'sell · refinance', L(K.thirty) + 2.6]].forEach(([x, lab, ts]) => { const e = ease(P(t, ts, .4)); s += `<circle cx="${120 + x}" cy="965" r="${16 * e}" fill="${C.gold}"/>` + T(120 + x, 1020, lab, {size: 24, fill: C.cream, anchor: x === 840 ? 'end' : x === 0 ? 'start' : 'middle', weight: 800, op: e}); });
    s += T(540, 1260, 'a clock,', {font: 'anton', size: 110, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.thirty) + 2.8, .5))});
    s += T(540, 1380, 'not a courtesy', {font: 'anton', size: 110, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.thirty) + 3.2, .5))});
  }
  return s;
}
