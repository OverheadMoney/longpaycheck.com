// Episode 19 — 0% Isn't $0: what selling $85,000 of stock gains really costs a retired couple (2027). Run the Number.
// Times from K (ep19/cues.js). Worlds: a December kitchen table with a brokerage statement; the 0% shelf (a stacked income
// column against the $102,100 line); the Social Security formula card; the two-column return; the gain chart; the calendar.
const kt = c => typeof c === 'number' ? c : K[c];
function S19(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }

// ---------------- props ----------------
function tableBg() {
  let s = wallBg('#06101F');
  s += glow(960, 720, 1300, '#FFD27A', .10, {squash: .3});
  s += R(0, 680, 1920, 400, {fill: '#0E1826'}) + R(0, 680, 1920, 4, {fill: '#1E2A3C'});
  return s;
}
// brokerage statement 560x330
function statementCard(o = {}) {
  const W0 = 560, H0 = 330;
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 8}) + R(0, 0, W0, 48, {fill: C.navy, rx: 8}) + R(0, 34, W0, 14, {fill: C.navy});
  s += T(22, 32, 'BROKERAGE STATEMENT · DECEMBER', {size: 15, ls: 3, fill: C.gold, weight: 900});
  s += R(24, 72, 300, 7, {fill: '#C9CDD3', rx: 3}) + R(24, 92, 220, 7, {fill: '#C9CDD3', rx: 3});
  s += T(24, 150, 'Cost basis', {size: 20, fill: C.dim, weight: 800}) + T(W0 - 24, 152, o.basis || '$90,000', {font: 'anton', size: 30, fill: C.dim, anchor: 'end'});
  s += T(24, 200, 'Market value', {size: 20, fill: C.ink, weight: 800}) + T(W0 - 24, 202, o.value || '$175,000', {font: 'anton', size: 30, fill: C.ink, anchor: 'end'});
  s += R(24, 222, W0 - 48, 3, {fill: C.ink});
  s += T(24, 272, 'Unrealized long-term gain', {size: 20, fill: C.ink, weight: 900}) + T(W0 - 24, 278, o.gain || '$85,000', {font: 'anton', size: 44, fill: '#1E6B4E', anchor: 'end'});
  s += T(24, 310, 'held more than one year', {size: 15, ls: 2, fill: C.dim, weight: 800});
  return s;
}
// the 0% shelf: a column of stacked income blocks against the $102,100 line. blocks [[label, amount, color, k]]; scale px per $
function shelf(blocks, o = {}) {
  const sc = o.sc || .0052, w = o.w || 300, line = o.line || 102100;
  let s = '', y = 0;
  blocks.forEach(([lab, amt, col, k]) => {
    const e = ease(k ?? 1); if (e <= 0) return;
    const h = amt * sc * e;
    s += R(0, y - h, w, h, {fill: col, rx: 4, op: .95}) + T(w / 2, y - h / 2 + 8, lab, {size: 18, fill: C.cream, anchor: 'middle', weight: 900, op: e});
    if (o.amounts) s += T(w + 16, y - h / 2 + 8, fm(amt), {font: 'anton', size: 26, fill: col === C.gold ? C.gold : C.cream, op: e});
    y -= h;
  });
  const lk = ease(o.lk ?? 1), ly = -line * sc;
  s += R(-60, ly - 3, w + 120, 6, {fill: C.block, op: lk}) + T(w + 70, ly + 8, o.lineLab || '$102,100 · 0% line', {size: 20, fill: C.block, weight: 900, op: lk});
  s += T(w + 70, ly - 30, 'taxable income', {size: 15, ls: 3, fill: C.block, weight: 800, op: lk});
  return s;
}
// the Social Security formula card 620x260: other income + half SS vs the $32,000 / $44,000 lines
function ssCard(o = {}) {
  const W0 = 620;
  let s = R(0, 0, W0, 260, {fill: C.cream, rx: 8}) + R(0, 0, W0, 44, {fill: '#1F5FA8', rx: 8}) + R(0, 30, W0, 14, {fill: '#1F5FA8'});
  s += T(20, 29, 'HOW MUCH OF SOCIAL SECURITY IS TAXED · IRC §86', {size: 15, ls: 2, fill: C.cream, weight: 900});
  s += T(20, 90, 'other income', {size: 20, fill: C.ink, weight: 800}) + T(300, 92, o.other || '$30,000', {font: 'anton', size: 30, fill: C.ink, anchor: 'end'});
  s += T(20, 130, '+ half of benefits', {size: 20, fill: C.ink, weight: 800}) + T(300, 132, '$21,000', {font: 'anton', size: 30, fill: C.ink, anchor: 'end'});
  s += R(20, 146, 280, 3, {fill: C.ink});
  s += T(20, 190, '= combined', {size: 20, fill: C.ink, weight: 900}) + T(300, 194, o.combined || '$51,000', {font: 'anton', size: 36, fill: o.hot || C.block, anchor: 'end'});
  s += T(340, 90, 'lines (joint, since 1983/1993)', {size: 16, ls: 1, fill: C.dim, weight: 800});
  s += T(340, 130, '$32,000 · 50% starts', {size: 20, fill: C.ink, weight: 800});
  s += T(340, 170, '$44,000 · 85% starts', {size: 20, fill: C.ink, weight: 800});
  s += T(340, 230, 'taxable benefits:', {size: 18, fill: C.ink, weight: 800}) + T(W0 - 20, 236, o.taxable || '$11,950', {font: 'anton', size: 40, fill: o.hot || C.block, anchor: 'end'});
  return s;
}
// gain chart: x gain 0..100k, y tax 0..4,000; points [[gain, tax, k]]; curve drawn through them in order
function gainChart(pts, o = {}) {
  const W0 = 900, H0 = 360, sx = W0 / 100000, sy = H0 / 4000;
  let s = R(0, -H0, W0, H0, {fill: '#0E1826', rx: 8, op: .6});
  for (const g of [20000, 40000, 60000, 80000, 100000]) s += R(g * sx, -H0, 1.5, H0, {fill: '#2E4062'}) + T(g * sx, 34, '$' + g / 1000 + 'k', {size: 16, fill: C.cream, anchor: 'middle', weight: 800, op: .7});
  for (const v of [1000, 2000, 3000]) s += R(0, -v * sy, W0, 1.5, {fill: '#2E4062'}) + T(-12, -v * sy + 6, fm(v), {size: 16, fill: C.cream, anchor: 'end', weight: 800, op: .7});
  s += T(-12, 34, 'tax', {size: 16, ls: 2, fill: C.gold, anchor: 'end', weight: 900}) + T(W0 / 2, 64, 'LONG-TERM GAIN SOLD', {size: 16, ls: 4, fill: C.gold, anchor: 'middle', weight: 900});
  let prev = null, d = '';
  pts.forEach(([g, v, k]) => {
    const e = ease(k ?? 1); if (e <= 0) return;
    const x = g * sx, y = -v * sy;
    if (prev) { const px = lerp(prev[0], x, e), py = lerp(prev[1], y, e); d += ` L${px} ${py}`; if (e >= 1) prev = [x, y]; else { prev = [px, py]; } }
    else { d += `M${x} ${y}`; prev = [x, y]; }
  });
  if (d) s += `<path d="${d}" stroke="${C.gold}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  pts.forEach(([g, v, k, lab]) => { const e = ease(k ?? 1); if (e >= 1 && lab) s += `<circle cx="${g * sx}" cy="${-v * sy}" r="11" fill="${C.cream}"/>` + T(g * sx, -v * sy - 24, lab, {font: 'anton', size: 26, fill: C.cream, anchor: 'middle'}); });
  return s;
}
function calendarDec(k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 300, 300, {fill: C.cream, rx: 10}) + R(0, 0, 300, 60, {fill: C.block, rx: 10}) + R(0, 40, 300, 20, {fill: C.block}) + T(150, 42, 'DECEMBER 2027', {size: 20, ls: 4, fill: C.cream, anchor: 'middle', weight: 900});
  for (let i = 0; i < 31; i++) { const x = 20 + (i % 7) * 38, y = 90 + Math.floor(i / 7) * 42; const hot = i === 30 && (o.hot ?? 0) > 0; s += (hot ? `<circle cx="${x + 14}" cy="${y + 10}" r="19" fill="${C.block}" opacity="${ease(o.hot)}"/>` : '') + T(x + 14, y + 17, String(i + 1), {size: 18, fill: hot ? C.cream : C.ink, anchor: 'middle', weight: 800}); }
  return G(s, {op: e});
}

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = tableBg() + glow(1300, 520, 900, '#FFD27A', .12, {squash: .7});
  const sk = ease(P(t, K.couple, .6));
  s += shadow(1400, 760, 300, 18, .45 * sk);
  s += G(statementCard({gain: '$20,000', value: '$110,000'}), {x: 1140, y: 380 + 50 * (1 - sk), r: 2, op: sk});
  s += stamp(1420, 440, '0% BRACKET', ease(P(t, K.taxfree, .5)), {fill: '#1E6B4E', size: 44, w: 360, r: -7});
  s += kicker(200, 150, 'Zero percent isn’t zero', ease(P(t, K.open, .4)));
  s += T(200, 230, 'a retired couple · federal tax this year:', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, K.couple, .5))});
  s += T(840, 236, '$0', {font: 'anton', size: 60, fill: '#7CD9A5', op: ease(P(t, K.couple + .6, .5))});
  s += T(200, 310, 'they sell $20,000 of long-term stock gains, inside the 0% bracket', {size: 28, fill: C.cream, weight: 800, op: ease(P(t, K.sell20, .5))});
  s += T(200, 380, 'the tax bill goes from nothing to', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, K.v1035 - .6, .5))});
  const v = countTo(t, K.v1035, 1035, 1.0);
  if (v > 0) s += T(200, 580, fm(v), {font: 'anton', size: 200, fill: C.gold, op: P(t, K.v1035, .2)});
  s += T(206, 640, 'NOT ON THE GAIN · THE GAIN REALLY IS 0%', {size: 28, ls: 5, fill: C.cream, weight: 900, op: ease(P(t, K.notgain, .5))});
  s += T(200, 700, 'the bill comes from somewhere else on the return', {size: 28, fill: C.gold, weight: 800, op: ease(P(t, K.elsewhere, .5))});
  // December
  s += G(calendarDec(P(t, K.december, .6), {hot: P(t, K.before31, .5)}), {x: 200, y: 760, s: .7});
  s += T(440, 820, 'the statement says you have a gain', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.statement, .5))});
  s += T(440, 860, 'someone says “the zero percent bracket”', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.statement + 2.0, .5))});
  s += T(440, 900, 'and the sale goes in before the 31st', {size: 24, fill: C.block, weight: 900, op: ease(P(t, K.before31, .5))});
  s += T(440, 960, 'so let’s read what the IRS actually says · and run it with 2027 numbers', {size: 22, fill: C.gold, weight: 800, op: ease(P(t, K.read, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v1035, K.premise - .3, 'Computed: IRC §86 (taxation of benefits), 2027 brackets and deductions (Rev. Proc. 2026-35); worked example in this episode, federal tax only');

// ================= PREMISE =================
S19('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'By the end of this', ease(P(t, K.premise, .4)));
  const tok = (x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };
  s += tok(200, K.p1, 'THE LINE', 'where 0% stops');
  s += tok(700, K.p2, 'THE FIRST $', 'why they cost the most');
  s += tok(1200, K.p3, 'THE ROOM', 'how much this couple has');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disclaimer, .4)) * (1 - ease(P(t, K.disclaimer + 5, .5)))});
  s += listAt(t, null, [[K.straight, 'the figures, straight from the IRS'], [K.straight + 1.4, 'the arithmetic, out loud']], {y: 640, size: 36, gap: 80, numbered: false});
  return s;
});

// ================= 1 · THE LINE =================
S19('s1', 'ltcg', (lt, t) => sectionCard(t, K.s1, 'One', ['The line']));
scene(K.ltcg - .2, K.s2 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(700, 520, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'Long-term capital gains · held more than a year · 2027', ease(P(t, K.ltcg, .4)));
  // the three rates
  [['0%', K.rates, '#1E6B4E'], ['15%', K.rates + .5, '#3A4660'], ['20%', K.rates + 1.0, C.block]].forEach(([tx, ts, col], i) => {
    const e = ease(P(t, ts, .5));
    s += G(R(0, 0, 200, 110, {fill: col, rx: 14}) + T(100, 76, tx, {font: 'anton', size: 64, fill: C.cream, anchor: 'middle'}), {x: 200 + i * 230, y: 190 + 20 * (1 - e), op: e});
  });
  s += T(200, 350, 'which one depends on taxable income · the gain stacked on top of everything else', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.stacked, .5))});
  // the shelf
  const lk = P(t, K.v102100, .6);
  s += G(shelf([['other income', 54000, '#3A4660', P(t, K.stacked, .8)], ['the gain', 48100, C.gold, P(t, K.stacked + .6, .8)]], {lk, amounts: false}), {x: 260, y: 960});
  s += T(900, 440, '$102,100', {font: 'anton', size: 100, fill: C.block, op: ease(P(t, K.v102100, .4))});
  s += T(900, 490, 'married filing jointly · taxable income', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.v102100 + .8, .5))});
  s += T(900, 600, '$51,050', {font: 'anton', size: 80, fill: '#E0912E', op: ease(P(t, K.v51050, .4))});
  s += T(900, 650, 'single filer', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.v51050 + .5, .5))});
  s += G(pill(0, 0, 'taxable income, not gross', {size: 26, fill: C.cream}), {x: 900, y: 700, op: ease(P(t, K.taxable, .5))});
  // deductions ledger
  const dd = [['standard deduction', '$33,200', ease(P(t, K.ded1, .45))], ['over 65 · $1,700 × 2', '$3,400', ease(P(t, K.ded2, .45))], ['senior deduction · $6,000 × 2', '$12,000', ease(P(t, K.ded3, .45))]];
  s += shadow(1620, 830, 220, 16, .45 * ease(P(t, K.ded, .5)));
  s += G(ledger('THIS COUPLE · BOTH OVER 65', dd, ['TAX STARTS ABOVE', fm(countTo(t, K.ded, 48600, .9)), ease(P(t, K.ded, .5)), '#1E6B4E'], {w: 440}), {x: 1400, y: 420, r: 1.2, op: ease(P(t, K.ded, .5))});
  s += T(900, 830, 'on paper: over $150,000 through the door,', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.onpaper, .5))});
  s += T(900, 870, 'gains inside it taxed at zero', {size: 26, fill: C.gold, weight: 900, op: ease(P(t, K.v150k, .5))});
  s += G(pill(0, 0, 'that part of the brochure is right', {size: 24, fill: '#1E6B4E', ink: C.cream}), {x: 900, y: 910, op: ease(P(t, K.brochure, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v102100, K.s2 - .3, 'Sources: IRS Rev. Proc. 2026-35 §3.03 (2027 maximum zero-rate amounts $102,100 joint / $51,050 single), §3.15 (standard deduction $33,200; §63(f) $1,700); IRS senior deduction $6,000, 2025–2028');

// ================= 2 · RUN IT =================
S19('s2', 'couple2', (lt, t) => sectionCard(t, K.s2, 'Two', ['Run it']));
scene(K.couple2 - .2, K.turn - .2, (lt, t) => {
  let s = tableBg() + glow(700, 520, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'The couple · no sale, then a $20,000 sale', ease(P(t, K.couple2, .4)));
  // the household row
  [['Social Security', '$42,000', K.ss42], ['IRA withdrawals', '$30,000', K.ira30], ['stock gain · unrealized', 'sitting there', K.brokerage]].forEach(([a, b, ts], i) => {
    const e = ease(P(t, ts, .5));
    s += G(R(0, 0, 400, 90, {fill: '#1B2A48', rx: 12}) + T(20, 36, a.toUpperCase(), {size: 15, ls: 3, fill: C.gold, weight: 900}) + T(20, 74, b, {font: 'anton', size: 34, fill: C.cream}), {x: 200 + i * 430, y: 170 + 20 * (1 - e), op: e});
  });
  // SS card
  const sale = ease(P(t, K.but, .8));
  s += shadow(520, 560, 300, 16, .45 * ease(P(t, K.formula, .5)));
  s += G(ssCard({other: sale > .5 ? '$50,000' : '$30,000', combined: sale > .5 ? '$71,000' : '$51,000', taxable: sale > .5 ? '$28,950' : '$11,950', hot: sale > .5 ? C.block : '#1E6B4E'}), {x: 200, y: 300, r: -1, op: ease(P(t, K.formula, .5))});
  s += T(200, 600, 'over the $44,000 line · $11,950 of benefits count as income', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.over44, .5)) * (1 - sale)});
  s += T(200, 600, '$71,000 · $28,950 counts · $17,000 more pulled in', {size: 22, fill: C.block, weight: 900, op: ease(P(t, K.v17000, .5))});
  // the two returns
  const A = [['IRA withdrawals', '$30,000', ease(P(t, K.nosale, .45))], ['taxable Social Security', '$11,950', ease(P(t, K.v11950, .45))], ['income', '$41,950', ease(P(t, K.v41950, .45))], ['minus deductions', '− $48,600', ease(P(t, K.v48600, .45)), '#1E6B4E'], ['taxable income', '$0', ease(P(t, K.tizero, .45))]];
  s += shadow(1150, 760, 240, 16, .45 * ease(P(t, K.nosale, .5)));
  s += G(ledger('NO SALE', A, ['FEDERAL TAX', fm(countTo(t, K.taxzero, 0, .5)), ease(P(t, K.taxzero, .5)), '#1E6B4E'], {w: 480}), {x: 900, y: 300, r: -.8, op: ease(P(t, K.nosale, .5)) * (1 - .6 * ease(P(t, K.sell, .5)))});
  const B = [['IRA + $20,000 gain', '$50,000', ease(P(t, K.sell, .45))], ['taxable Social Security', '$28,950', ease(P(t, K.v28950, .45)), C.block], ['income', '$78,950', ease(P(t, K.income, .45))], ['minus deductions', '− $48,600', ease(P(t, K.income + .9, .45)), '#1E6B4E'], ['taxable income · $20,000 gain at 0%', '$30,350', ease(P(t, K.v30350, .45))], ['the other $10,350 · ordinary, at 10%', '$1,035', ease(P(t, K.v10350, .45)), C.block]];
  s += shadow(1620, 800, 240, 16, .45 * ease(P(t, K.sell, .5)));
  s += G(ledger('SELL $20,000 OF GAIN', B, ['FEDERAL TAX', fm(countTo(t, K.v1035b, 1035, .8)), ease(P(t, K.v1035b, .5)), C.block], {w: 480}), {x: 1400, y: 300, r: 1.0, op: ease(P(t, K.sell, .5))});
  s += G(pill(0, 0, 'the gain itself: taxed at 0% · true', {size: 24, fill: '#1E6B4E', ink: C.cream}), {x: 200, y: 680, op: ease(P(t, K.gainzero, .5)) * (1 - sale)});
  s += stamp(560, 820, 'THE TORPEDO', ease(P(t, K.torpedo, .6)), {fill: C.block, size: 54, w: 460, r: -6});
  s += T(200, 940, 'a 0% sale, taxed at about 5% · through the back door', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.fivepct, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.formula, K.turn - .3, 'Computed: IRC §86 (50% of benefits over $32,000 combined income, 85% over $44,000, joint); 2027 deductions and brackets, Rev. Proc. 2026-35; federal tax only');
// the turn: the gain chart
scene(K.turn - .2, K.s3 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 500, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'The turn · sell more, and the shape goes backwards', ease(P(t, K.turn, .4)));
  const pts = [[0, 0, 1], [20000, 1035, P(t, K.turn, .6), '$1,035'], [40000, 1710, P(t, K.sell40, .8), '$1,710'], [60000, 1710, P(t, K.sixty, .6), '$1,710'], [80000, 1710, P(t, K.eighty, .6), '$1,710'], [85000, 1710, P(t, K.v85000, .4)], [100000, 1710 + 15000 * .15, P(t, K.fifteen, .8), '15%']];
  s += G(gainChart(pts), {x: 260, y: 640});
  s += T(1260, 250, 'sell $40,000', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.sell40, .5))});
  s += T(1260, 300, 'Social Security tops out: 85% of benefits', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.topsout, .5))});
  s += T(1260, 340, '$35,700 · the most that can ever be taxed', {size: 22, fill: C.block, weight: 900, op: ease(P(t, K.v35700, .5))});
  s += T(1260, 420, fm(countTo(t, K.v1710, 1710, .8)), {font: 'anton', size: 80, fill: C.gold, op: P(t, K.v1710, .2)});
  s += G(pill(0, 0, 'from here, extra gain costs nothing', {size: 22, fill: '#1E6B4E', ink: C.cream}), {x: 1260, y: 470, op: ease(P(t, K.nothing, .5))});
  s += T(1260, 580, 'the room runs out at', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.room, .5))});
  s += T(1260, 660, fm(countTo(t, K.v85000, 85000, 1.0)), {font: 'anton', size: 90, fill: C.cream, op: P(t, K.v85000, .2)});
  s += T(1260, 700, 'of gain · taxable income touches $102,100 · next dollar 15%', {size: 20, fill: C.cream, weight: 800, op: ease(P(t, K.touches, .5))});
  // backwards
  const bk = ease(P(t, K.backwards, .5));
  s += R(200, 760, 1520, 3, {fill: '#2E4062', op: bk});
  s += T(200, 830, 'the first $20,000 of gain', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, K.first20, .5))}) + T(760, 836, '$1,035', {font: 'anton', size: 60, fill: C.block, op: ease(P(t, K.first20 + .6, .4))});
  s += T(200, 920, 'the next $65,000 of gain', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, K.next65, .5))}) + T(760, 926, '$675', {font: 'anton', size: 60, fill: '#7CD9A5', op: ease(P(t, K.next65 + .6, .4))});
  s += G(pill(0, 0, 'the expensive dollars are the first ones', {size: 28, fill: C.gold, ink: C.navy}), {x: 1100, y: 860, op: ease(P(t, K.expensive, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.turn, K.s3 - .3, 'Computed: same couple, gains of $20,000 to $100,000; §86 caps taxable benefits at 85%; 0% rate up to $102,100 of taxable income, 15% above (Rev. Proc. 2026-35)');

// ================= 3 · THE FINE PRINT =================
S19('s3', 'date', (lt, t) => sectionCard(t, K.s3, 'Three', ['The fine print']));
scene(K.date - .2, K.check - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 540, 1000, '#FFD27A', .10, {squash: .6});
  s += kicker(200, 130, 'Three lines before you sell', ease(P(t, K.date, .4)));
  // 1 date
  const k1 = ease(P(t, K.date, .5));
  s += T(200, 230, '1 · the date', {size: 32, fill: C.gold, weight: 900, op: k1});
  s += G(calendarDec(P(t, K.date, .6), {hot: P(t, K.dec31, .5)}), {x: 200, y: 260, s: .8});
  s += T(200, 560, 'trade date, not settlement', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.tradedate, .5))});
  s += T(200, 595, 'Dec 31 = a 2027 sale', {size: 22, fill: C.block, weight: 900, op: ease(P(t, K.dec31, .5))});
  // 2 buy back
  const k2 = ease(P(t, K.buyback, .5));
  s += T(700, 230, '2 · buy it right back', {size: 32, fill: C.gold, weight: 900, op: k2});
  s += G(pill(0, 0, 'wash-sale rule: losses only', {size: 22, fill: C.cream}), {x: 700, y: 270, op: ease(P(t, K.wash, .5))});
  const rk = ease(P(t, K.reset, .8));
  s += G(R(0, 0, 200, 110, {fill: '#1B2A48', rx: 12}) + T(100, 40, 'COST BASIS', {size: 14, ls: 3, fill: C.gold, anchor: 'middle', weight: 900}) + T(100, 86, rk > .5 ? '$175,000' : '$90,000', {font: 'anton', size: 36, fill: rk > .5 ? '#7CD9A5' : C.cream, anchor: 'middle'}), {x: 700, y: 350, op: ease(P(t, K.wash + 1.5, .5))});
  s += T(930, 420, rk > .5 ? '← reset to today’s price' : 'sell · buy the same shares', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.wash + 2.5, .5))});
  s += T(700, 540, 'the move the bracket was built for', {size: 22, fill: C.gold, weight: 900, op: ease(P(t, K.built, .5))});
  // 3 travels
  const k3 = ease(P(t, K.travels, .5));
  s += T(1250, 230, '3 · the number travels', {size: 32, fill: C.gold, weight: 900, op: k3});
  s += T(1250, 280, 'AGI → Medicare reads it two years later', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.medicare, .5))});
  const bar = (x, y, w, lab, val, k, col) => k <= 0 ? '' : G(R(0, 0, w * ease(k), 50, {fill: col, rx: 8}) + T(12, 33, lab, {size: 16, ls: 2, fill: C.cream, weight: 900}) + T(w * ease(k) + 16, 34, val, {font: 'anton', size: 30, fill: col}), {x, y, op: ease(k)});
  s += bar(1250, 320, 460, 'COUPLE · first surcharge line', '$224,000', P(t, K.v224k, .8), '#3A4660');
  s += bar(1250, 400, 310, 'THIS COUPLE · AGI', '$150,800', P(t, K.v224k + .8, .8), '#1E6B4E');
  s += bar(1250, 480, 230, 'SINGLE · line', '$112,000', P(t, K.v112k, .8), C.block);
  s += T(1250, 580, 'state tax on top · most states have no 0% bracket', {size: 20, fill: C.cream, weight: 800, op: ease(P(t, K.state, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.date, K.check - .3, 'Sources: IRS Pub. 550 (trade date; wash-sale rule applies to losses); CMS 2027 IRMAA first line $224,000 joint / $112,000 single (Federal Register, Nov 19, 2026)');
S19('check', 'pattern', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check, .4)));
  s += listAt(t, null, [[K.line15, 'Last year’s return · taxable income, line 15'], [K.gap, 'The gap to $102,100 (joint) or $51,050 (single) is your gross room'], [K.line6, 'Lines 6a and 6b · if 6b is under 85% of 6a, the first dollars pull more in']], {y: 260, size: 28, gap: 130, numbered: true});
  s += G(pill(0, 0, 'a fee-only fiduciary or a CPA can run the sale both ways · before Dec 31 · with your state on top', {size: 22, fill: C.cream}), {x: 200, y: 720, op: ease(P(t, K.fiduciary, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.pattern - .2, K.subscribe - .2, (lt, t) => {
  let s = tableBg();
  const pk = ease(P(t, K.pattern, .5));
  s += kicker(200, 130, 'The pattern', pk);
  s += G(gainChart([[0, 0, 1], [20000, 1035, 1, '$1,035'], [40000, 1710, 1, '$1,710'], [85000, 1710, 1, '$1,710'], [100000, 3960, 1, '15%']]), {x: 820, y: 620, s: .9, op: pk});
  s += T(200, 300, 'the 0% bracket is real', {size: 40, fill: '#7CD9A5', weight: 900, op: pk});
  s += T(200, 360, 'and generous: $85,000 of gains for $1,710', {size: 28, fill: C.cream, weight: 800, op: ease(P(t, K.generous, .5))});
  s += T(200, 480, 'the first dollars through it', {size: 32, fill: C.cream, weight: 800, op: ease(P(t, K.firstlast, .5))}) + T(200, 530, 'are the ones that cost you', {size: 32, fill: C.block, weight: 900, op: ease(P(t, K.firstlast + .8, .5))});
  s += T(200, 620, 'the last dollars', {size: 32, fill: C.cream, weight: 800, op: ease(P(t, K.free, .5))}) + T(200, 670, 'are the ones that are free', {size: 32, fill: '#7CD9A5', weight: 900, op: ease(P(t, K.free + .6, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR19, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 420, 900, '#FFD27A', .12, {squash: .7});
  s += `<g transform="translate(960 540) scale(1.04) translate(-960 -560)">${Blur(tableBg(), 6, .4)}</g>`;
  s += R(0, 0, 1920, 1080, {fill: '#071328', op: .55});
  const su = ease(P(t, K.cadence, .5)) * (1 - ease(P(t, K.tagline - .6, .5)));
  s += T(960, 300, 'New numbers every Tuesday and Friday.', {size: 54, anchor: 'middle', weight: 900, op: su});
  s += T(960, 390, 'Subscribe, so the next one finds you.', {size: 44, anchor: 'middle', weight: 700, fill: C.gold, op: su * ease(P(t, K.subscribe, .4))});
  s += T(960, 300, 'Will your money last', {size: 96, anchor: 'middle', weight: 900, op: ease(P(t, K.tagline - .3, .6))});
  s += T(960, 420, 'as long as you do?', {size: 96, anchor: 'middle', weight: 900, fill: C.gold, op: ease(P(t, K.tagline + .4, .6))});
  return s;
});

// ================= POLISH =================
kinetic(K.expensive, null, {n: 6, y: 64, size: 50, gold: ['first'], hold: .9});
hero(K.v1035, K.notgain - .2, {cx: 600, cy: 560, s1: 1.05, r: 600});
hero(K.v1035b, K.torpedo - .3, {cx: 1640, cy: 760, s1: 1.04, r: 520});
hero(K.v85000, K.backwards - .3, {cx: 1500, cy: 640, s1: 1.04, r: 520});
chapters([['The line', K.s1], ['Run it', K.s2], ['The fine print', K.s3]], K.premise, K.pattern - .3,
  {hide: [[K.ltcg, K.s2], [K.couple2, K.s3], [K.date, K.check]]});
window.SWELLS = [K.v1035, K.v1035b, K.v85000, K.pattern, K.tagline];
window.DIP = [K.v1035, K.v1035 + 4.0];
