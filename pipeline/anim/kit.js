// Long Paycheck motion kit: reusable scene builders. All times are absolute seconds on the voiceover.
const AX = {a0: 62, a1: 95};
function axX(age, x0 = 160, x1 = 1600) { return x0 + (x1 - x0) * (age - AX.a0) / (AX.a1 - AX.a0); }
const fmtMoney = v => '$' + Math.round(v).toLocaleString('en-US');

// count-up figure, returns svg at centre
function bigNum(t, t0, value, o = {}) {
  const k = ease(P(t, t0, o.dur || 1.2));
  const v = value * k;
  const txt = o.text ? o.text : (o.pct ? (v).toFixed(o.dec ?? 0) + '%' : (o.prefix ?? '$') + v.toLocaleString('en-US', {minimumFractionDigits: o.dec || 0, maximumFractionDigits: o.dec || 0}) + (o.suffix || ''));
  return T(o.x ?? 960, o.y ?? 560, txt, {font: 'anton', size: o.size || 260, fill: o.fill || C.gold, anchor: o.anchor || 'middle', op: P(t, t0, .2)});
}
// numbered or plain list with item times: items [[t, text, {gold, big}]]
function listAt(t, title, items, o = {}) {
  const x = o.x ?? 200, y0 = o.y ?? 230;
  let s = title ? kicker(x, y0 - 70, title, ease(P(t, o.t0 ?? items[0][0] - .4, .4))) + rule(x, y0 - 40, 220, {op: ease(P(t, o.t0 ?? items[0][0] - .3, .4))}) : '';
  items.forEach(([ts, text, st = {}], i) => {
    const p = ease(P(t, ts, .45)), y = y0 + 40 + i * (o.gap || 110);
    if (o.numbered) s += G(`<circle r="38" fill="${C.gold}"/>` + T(0, 18, String(i + 1), {font: 'anton', size: 50, fill: C.navy, anchor: 'middle'}), {x: x + 38, y: y - 18, op: p});
    s += T(x + (o.numbered ? 110 : 0) + (1 - p) * 40, y, text, {size: st.size || o.size || 58, font: st.anton ? 'anton' : undefined, fill: st.gold ? C.gold : st.red ? C.red : C.cream, op: p});
  });
  return s;
}
// math build: lines [[t, text]] last one gold & big
function mathAt(t, title, lines, o = {}) {
  const x = o.x ?? 200; let y = o.y ?? 280;
  let s = kicker(x, y - 90, title, ease(P(t, lines[0][0] - .4, .4)));
  lines.forEach(([ts, text], i) => {
    const last = i === lines.length - 1 && !o.noResult, p = ease(P(t, ts, .45));
    if (last) { s += rule(x, y - 10, 900 * p, {op: p}); y += 60; }
    s += T(x + (1 - p) * 30, y + (last ? 90 : 0), text, {size: last ? 150 : 64, font: last ? 'anton' : undefined, fill: last ? C.gold : C.cream, op: p});
    y += last ? 180 : 105;
  });
  return s;
}
// ledger: rows [[t,label,value,{hl,red}]], total [t,label,value]
function ledgerAt(t, title, rows, total, o = {}) {
  const x0 = o.x0 ?? 260, x1 = o.x1 ?? 1500; let y = o.y ?? 260;
  let s = kicker(x0, y - 70, title, ease(P(t, o.t0 ?? rows[0][0] - .5, .4)));
  rows.forEach(([ts, lab, val, st = {}]) => {
    const p = ease(P(t, ts, .45));
    const col = st.hl ? C.gold : st.red ? C.red : C.cream;
    s += T(x0, y + 50, lab.toUpperCase(), {size: 44, ls: 3, fill: col, op: p});
    s += T(x1, y + 64, val, {font: 'anton', size: 96, fill: col, anchor: 'end', op: p});
    if (st.empty) s += R(x0 - 24, y - 26, x1 - x0 + 48, 120, {fill: 'none', stroke: C.block, sw: 6, op: p});
    y += 140;
  });
  if (total) {
    const [ts, lab, val] = total, p = ease(P(t, ts, .6));
    s += rule(x0, y + 10, (x1 - x0) * p, {op: p});
    s += T(x0, y + 80, lab.toUpperCase(), {size: 38, ls: 3, op: p});
    s += T(x1, y + 220, val, {font: 'anton', size: 170, fill: o.dimTotal ? C.cream : C.gold, anchor: 'end', op: p});
  }
  return s;
}
// age axis 62–95 with marks [[t, age, label, color]] and spans [[t, a, b, color, label]]
function ageAxis(t, t0, marks = [], spans = [], o = {}) {
  const y = o.y ?? 640, p = ease(P(t, t0, .6));
  let s = rule(160, y, 1440 * p, {fill: o.axisCol || C.cream, op: p});
  if (o.ticks !== false) for (const a of (o.ticks || [62, 65, 70, 75, 80, 85, 90, 95])) {
    s += T(axX(a), y + 70, String(a), {font: 'anton', size: 44, anchor: 'middle', op: p * .9});
  }
  spans.forEach(([ts, a, b, col, lab]) => {
    const q = ease(P(t, ts, .7));
    s += R(axX(a), y - 16, (axX(b) - axX(a)) * q, 32, {fill: col || C.gold, rx: 4});
    if (lab) s += T((axX(a) + axX(b)) / 2, y + 130, lab, {size: 36, ls: 3, anchor: 'middle', fill: col || C.gold, op: P(t, ts + .3, .3)});
  });
  marks.forEach(([ts, a, lab, col, dy = 0]) => {
    const q = back(P(t, ts, .5));
    s += R(axX(a) - 5, y - (90 - dy) * q, 10, (90 - dy) * q, {fill: col || C.gold});
    s += T(axX(a), y - 120 + dy, lab, {font: 'anton', size: 64, anchor: 'middle', fill: col || C.gold, op: clamp(q)});
  });
  return s;
}
// section title card, animated
function sectionCard(t, t0, partWord, head) {
  const p = ease(P(t, t0, .6));
  let s = T(200, 430, partWord.toUpperCase(), {size: 40, fill: C.gold, ls: 8, op: p});
  s += rule(200, 470, 260 * p, {op: p});
  head.forEach((h, i) => { s += T(200 + (1 - ease(P(t, t0 + .15 + i * .12, .5))) * 60, 590 + i * 120, h, {size: 108, weight: 900, op: ease(P(t, t0 + .15 + i * .12, .5))}); });
  return s;
}
// lower third overlay
function lowerThird(t, t0, text, dur = 5) {
  const p = P(t, t0, .3) * (1 - P(t, t0 + dur, .3));
  if (p <= 0) return '';
  const w = text.length * 19 + 80;
  return R(96, 864, w, 81, {fill: C.navy, op: .95 * p}) + R(96, 864, 11, 81, {fill: C.gold, op: p}) + T(138, 918, text, {size: 36, ls: 1, op: p});
}
function charImg(name, x, y, w, h, op = 1) {
  return `<image href="file:///home/claude/anim/character_${name}.png" x="${x}" y="${y}" width="${w}" height="${h}" opacity="${op}" preserveAspectRatio="xMidYMax meet"/>`;
}
// statement mock: columns [[label, value, highlight]]
function statement(t, t0, title, cols) {
  const p = ease(P(t, t0, .6));
  let s = G(R(0, 0, 1200, 620, {fill: C.cream, rx: 8}) + T(50, 80, title, {size: 34, fill: C.ink, ls: 3, weight: 900}) +
    [0, 1, 2, 3].map(i => R(50, 120 + i * 30, [900, 760, 820, 500][i], 10, {fill: C.grey, rx: 4})).join(''), {x: 360, y: 290 + (1 - p) * 60, op: p});
  cols.forEach(([lab, val, hl, ts], i) => {
    const q = ease(P(t, ts ?? t0 + .5 + i * .2, .4));
    const x = 420 + i * 370, y = 550;
    s += R(x, y, 330, 280, {fill: hl ? C.gold : '#EFE8D8', rx: 6, op: q});
    s += T(x + 165, y + 70, lab, {size: 34, fill: C.ink, ls: 3, anchor: 'middle', op: q, weight: 900});
    s += T(x + 165, y + 200, val, {font: 'anton', size: 90, fill: C.ink, anchor: 'middle', op: q});
  });
  return s;
}
