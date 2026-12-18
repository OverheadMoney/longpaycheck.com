// Episode 28 — Roth conversions on 2027 numbers: pay $97,506 now or $183,150 later on the same IRA. Run the Number.
// World: a study with a two-drawer filing cabinet (TRADITIONAL / ROTH), a staircase of tax brackets, gates for the two
// walls, and a wall calendar for the clock. No road/sign (Ep27), no binder/desk lamp (Ep26), no mailbox (Ep25), no cards (Ep24).
const kt = c => typeof c === 'number' ? c : K[c];
function S28(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }
const fmK = v => '$' + Math.round(v).toLocaleString('en-US');
const GREEN = '#7CD9A5', AMBER = '#FFB347', STEEL = '#3B4D77';

// ---------------- props ----------------
function studyBg() {
  let s = wallBg('#0B1730');
  s += `<defs><linearGradient id="wall28" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1730"/><stop offset="1" stop-color="#1E2A44"/></linearGradient></defs>`;
  s += `<rect x="0" y="0" width="1920" height="820" fill="url(#wall28)"/>`;
  s += glow(1500, 300, 900, '#FFB347', .08, {squash: .7});
  s += R(0, 820, 1920, 260, {fill: '#1A1E28'});          // floor
  s += R(0, 812, 1920, 10, {fill: '#2A3142'});           // baseboard
  return s;
}
// two-drawer filing cabinet; k animates in; o.open = 0..1 slides the top drawer out; o.openBot for the bottom one
function cabinet(x, y, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = 360, DH = 200;
  let s = shadow(W0 / 2, DH * 2 + 40, 220, 26, .45);
  s += R(0, 0, W0, DH * 2 + 30, {fill: '#2E3A52', rx: 10});
  const drawer = (yy, label, amt, col, out) => {
    let d = R(0, 0, W0 - 24, DH - 20, {fill: col, rx: 8});
    d += R(W0 / 2 - 120, 22, 240, 44, {fill: C.cream, rx: 6});
    d += T(W0 / 2, 51, label, {size: 14, ls: 3, fill: C.navy, anchor: 'middle', weight: 900});
    d += R(W0 / 2 - 60, DH - 70, 120, 14, {fill: '#C9CDD3', rx: 7});
    if (amt) d += T(W0 / 2, DH - 92, amt, {font: 'anton', size: 36, fill: C.cream, anchor: 'middle'});
    const ox = 90 * (out || 0);
    return G(R(12 + ox, 0, W0 - 24, DH - 20, {fill: '#1B2538', rx: 8, op: out ? .9 : 0}) + G(d, {x: 12 + ox}), {y: yy});
  };
  s += drawer(12, o.topLabel || 'TRADITIONAL IRA', o.topAmt, C.navy, o.open);
  s += drawer(DH + 18, o.botLabel || 'ROTH IRA', o.botAmt, '#1E5A3B', o.openBot);
  return G(s, {x, y: y + 30 * (1 - e), op: e});
}
// sealed envelope with a label
function envelope(x, y, l1, l2, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 420;
  let s = R(0, 0, W0, 220, {fill: C.cream, rx: 8}) + `<polygon points="0,0 ${W0},0 ${W0 / 2},120" fill="#E8DFC8"/>`;
  s += R(W0 / 2 - 36, 84, 72, 72, {fill: C.block, rx: 36});
  s += T(W0 / 2, 134, 'IRS', {size: 22, ls: 2, fill: C.cream, anchor: 'middle', weight: 900});
  s += T(W0 / 2, 182, l1, {size: 16, ls: 3, fill: C.ink, anchor: 'middle', weight: 900});
  if (l2) s += T(W0 / 2, 206, l2, {size: 13, ls: 3, fill: '#6B7280', anchor: 'middle', weight: 900});
  return G(s, {x, y: y + 40 * (1 - e), r: o.r, op: e});
}
// bracket staircase: 4 px per $1,000 up to $250,000; fill = taxable income filled along the steps
function stairs(x, y, fillTo, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const X = v => Math.min(v, 250000) / 250; // 1000 px per $250,000
  const steps = [[0, 25600, 70, '10%'], [25600, 104050, 120, '12%'], [104050, 218250, 190, '22%'], [218250, 250000, 260, '24%']];
  let s = '';
  const f = Math.min(fillTo, 250000) * ease(k);
  steps.forEach(([a, b, h, lab]) => {
    s += R(X(a), -h, X(b) - X(a) - 4, h, {fill: STEEL, rx: 4, op: .55 * e});
    if (f > a) s += R(X(a), -h, X(Math.min(f, b)) - X(a) - 4, h, {fill: o.col || C.gold, rx: 4, op: .9});
    s += T(X(a) + 14, -h + 30, lab, {size: 22, ls: 2, fill: f >= b - 1 ? C.navy : C.cream, weight: 900, op: e});
  });
  // boundary labels
  [[25600, '$25,600'], [104050, '$104,050'], [218250, '$218,250']].forEach(([v, lab]) => { s += R(X(v) - 3, -270, 2, 300, {fill: '#9FB0D0', op: .35 * e}); s += T(X(v) - 2, 54, lab, {size: 15, fill: '#9FB0D0', anchor: 'middle', weight: 800, op: e}); });
  s += R(0, 0, 1000, 3, {fill: '#9FB0D0', op: .6 * e});
  s += T(0, 54, '$0', {size: 15, fill: '#9FB0D0', anchor: 'middle', weight: 800, op: e});
  s += T(0, 82, 'TAXABLE INCOME · MARRIED FILING JOINTLY · 2027', {size: 13, ls: 3, fill: C.gold, weight: 900, op: e});
  return G(s, {x, y});
}
// a wall/gate: post with a plaque; big line and small line
function gate(x, y, big, small, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const col = o.col || C.block;
  let s = R(-10, 0, 20, 300, {fill: col}) + R(-200, -130, 400, 130, {fill: C.cream, rx: 10, stroke: col, sw: 8});
  s += T(0, -72, big, {font: 'anton', size: o.size || 54, fill: col, anchor: 'middle'});
  s += T(0, -30, small, {size: 15, ls: 3, fill: C.navy, anchor: 'middle', weight: 900});
  if (o.tag) s += G(R(-150, 40, 300, 40, {fill: col, rx: 8}) + T(0, 67, o.tag, {size: 16, ls: 3, fill: C.cream, anchor: 'middle', weight: 900}), {});
  return G(s, {x, y: y + 30 * (1 - e), op: e});
}
// wall calendar page
function calendar(x, y, year, line, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 300, 260, {fill: C.cream, rx: 10}) + R(0, 0, 300, 70, {fill: o.col || C.navy, rx: 10}) + R(0, 50, 300, 20, {fill: o.col || C.navy});
  s += `<circle cx="80" cy="0" r="10" fill="#C9CDD3"/><circle cx="220" cy="0" r="10" fill="#C9CDD3"/>`;
  s += T(150, 48, line, {size: 18, ls: 3, fill: C.gold, anchor: 'middle', weight: 900});
  s += T(150, 190, year, {font: 'anton', size: 110, fill: C.ink, anchor: 'middle'});
  if (o.sub) s += T(150, 236, o.sub, {size: 15, ls: 3, fill: '#6B7280', anchor: 'middle', weight: 900});
  return G(s, {x, y: y + 30 * (1 - e), op: e});
}
function card(title, rows, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 520, H0 = 90 + rows.length * 52;
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 8}) + R(0, 0, W0, 50, {fill: C.navy, rx: 8}) + R(0, 36, W0, 14, {fill: C.navy});
  s += T(22, 33, title, {size: 15, ls: 3, fill: C.gold, weight: 900});
  let y = 90;
  rows.forEach(([lab, val, hot]) => {
    if (hot) s += R(12, y - 28, W0 - 24, 44, {fill: hot === 'red' ? '#F6D5D0' : hot === 'green' ? '#D9F0E1' : '#F7E7B5', rx: 6});
    s += T(26, y, lab, {size: 20, fill: C.ink, weight: 800});
    if (val) s += T(W0 - 26, y + 2, val, {font: 'anton', size: hot === 'red' ? 36 : 28, fill: hot === 'red' ? C.block : C.ink, anchor: 'end'});
    y += 52;
  });
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), op: e});
}
const tok28 = (t, x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: a.length > 12 ? 48 : 60, fill: C.gold, anchor: 'middle'}) + T(220, 150, b, {size: 20, ls: 3, fill: C.cream, anchor: 'middle', weight: 900}), {x, y: 300 + 30 * (1 - e), op: e}); };
const bigline = (t, ts, y, txt, col, size = 48) => T(200, y, txt, {font: 'anton', size, fill: col, op: ease(P(t, ts, .5))});

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = studyBg();
  s += cabinet(1420, 330, P(t, K.open, .6), {topAmt: '$1,000,000', open: ease(P(t, K.bill, .6))});
  s += envelope(1120, 150, 'TAX BILL', 'NOT YET SENT', P(t, K.bill + .3, .6), {r: -6});
  s += kicker(200, 130, 'A million dollars in an IRA', ease(P(t, K.open, .5)));
  s += T(200, 290, 'PAY IT THIS YEAR', {size: 18, ls: 4, fill: GREEN, weight: 900, op: ease(P(t, K.now, .5))});
  s += T(200, 400, fmK(countTo(t, K.v97, 97506)), {font: 'anton', size: 110, fill: GREEN, op: ease(P(t, K.v97, .4))});
  s += T(200, 500, 'WAIT FOR IT', {size: 18, ls: 4, fill: C.block, weight: 900, op: ease(P(t, K.later, .5))});
  s += T(200, 610, fmK(countTo(t, K.v183, 183150)), {font: 'anton', size: 110, fill: C.block, op: ease(P(t, K.v183, .4))});
  s += T(200, 700, 'same money · same account', {size: 26, ls: 2, fill: C.cream, weight: 800, op: ease(P(t, K.same, .5))});
  s += G(R(0, 0, 560, 150, {fill: C.gold, rx: 12}) + T(280, 72, fmK(85644) + ' APART', {font: 'anton', size: 60, fill: C.navy, anchor: 'middle'}) + T(280, 118, t >= K.months ? '17 MONTHS OF A $5,000 PAYCHECK' : '', {size: 16, ls: 3, fill: C.navy, anchor: 'middle', weight: 900}), {x: 200, y: 740 + 30 * (1 - ease(P(t, K.v85, .5))), op: ease(P(t, K.v85, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v97, K.premise - .3, 'Stated example: couple 66, $60,000 income, $1,000,000 traditional IRA; nine conversions to the top of 12% vs the same dollars at 22% later. calc.py.');

// ================= PREMISE =================
S28('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'Three numbers', ease(P(t, K.premise, .4)));
  s += tok28(t, 200, K.n1, 'THE ROOM', 'how much, at 12%');
  s += tok28(t, 700, K.n2, 'THE WALLS', 'just past that number');
  s += tok28(t, 1200, K.n3, 'THE CLOCK', 'five years, from January');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disc, .4)) * (1 - ease(P(t, K.disc + 5, .5)))});
  return s;
});

// ================= 1 · THE ROOM =================
S28('s1', 'moves', (lt, t) => sectionCard(t, K.s1, 'One', ['The room']));
scene(K.moves - .2, K.couple - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'What a conversion is', ease(P(t, K.moves, .4)));
  const mv = ease(P(t, K.moves + .6, 1.2));
  s += cabinet(1420, 330, 1, {topAmt: '', botAmt: '', open: 1 - mv, openBot: mv});
  // folder moving from top drawer to bottom drawer
  s += G(R(0, 0, 220, 60, {fill: AMBER, rx: 6}) + T(110, 38, 'IRA DOLLARS', {size: 15, ls: 3, fill: C.navy, anchor: 'middle', weight: 900}), {x: 1490, y: 380 + 218 * mv, op: ease(P(t, K.moves, .4))});
  s += bigline(t, K.added, 300, 'added to this year\'s income', C.cream);
  s += bigline(t, K.added + .6, 370, 'taxed now, not later', C.block);
  s += bigline(t, K.grows, 500, 'then it grows tax-free', GREEN);
  s += bigline(t, K.grows + .6, 570, 'no required withdrawals, ever', GREEN);
  s += T(200, 760, 'at what rate do you pay now?', {font: 'anton', size: 64, fill: C.gold, op: ease(P(t, K.rateq, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
scene(K.couple - .2, K.minus - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'The couple', ease(P(t, K.couple, .4)));
  s += card('THE COUPLE · 2027', [['Both 66 · married filing jointly', ''], ['Pension + interest', t >= K.inc60 ? '$60,000' : ''], ['Social Security', t >= K.ssnot ? 'not yet' : ''], ['Traditional IRAs', t >= K.ira1m ? '$1,000,000' : '', t >= K.ira1m ? 'gold' : null]], P(t, K.couple, .5), {x: 200, y: 200, w: 640});
  s += G(ledger('INCOME BEFORE ANY TAX · 2027', [['Standard deduction', '$33,200', ease(P(t, K.std, .5))], ['Over 65 · $1,700 × 2', '$3,400', ease(P(t, K.plus65, .5))], ['Senior deduction · $6,000 × 2', '$12,000', ease(P(t, K.senior, .5))]], ['TAX-FREE INCOME', '$48,600', ease(P(t, K.d486, .5)), C.navy], {w: 640}), {x: 1060, y: 200});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.std, K.minus - .3, 'IRS Rev. Proc. 2026-35 (Nov 5, 2026): 2027 standard deduction $33,200 joint, +$1,700 per spouse 65+. P.L. 119-21: senior deduction $6,000 each.');
scene(K.minus - .2, K.check1 - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'The room', ease(P(t, K.minus, .4)));
  s += T(200, 230, '$60,000 − $48,600', {font: 'anton', size: 48, fill: C.cream, op: ease(P(t, K.minus, .5))});
  s += T(200, 310, '= $11,400 taxable', {font: 'anton', size: 48, fill: C.gold, op: ease(P(t, K.ti114, .5))});
  const fill = t < K.top12 ? 11400 : 11400 + (104050 - 11400) * ease(P(t, K.top12, 1.4));
  s += stairs(200, 660, fill, P(t, K.ti114, .6));
  // room bracket
  const rk = ease(P(t, K.room, .6));
  if (rk > 0) { const xa = 200 + 11400 / 250, xb = 200 + 104050 / 250; s += R(xa, 400, (xb - xa) * rk, 4, {fill: GREEN}); s += R(xa, 392, 3, 20, {fill: GREEN}); s += R(xb - 3, 392, 3, 20, {fill: GREEN, op: rk}); s += T((xa + xb) / 2, 380, 'THE ROOM', {size: 16, ls: 4, fill: GREEN, anchor: 'middle', weight: 900, op: rk}); }
  s += T(200 + 57800 / 250, 480, fmK(countTo(t, K.v925, 92500)), {font: 'anton', size: 64, fill: GREEN, anchor: 'middle', op: ease(P(t, K.v925, .4))});
  s += T(200 + 57800 / 250, 515, 'TO CONVERT · THE DEDUCTION GIVES UP THE OTHER $150', {size: 13, ls: 3, fill: GREEN, anchor: 'middle', weight: 900, op: ease(P(t, K.v925 + .6, .5))});
  s += G(ledger('TAX ON THE CONVERSION', [['Converted', '$92,500', ease(P(t, K.convert, .5))], ['Senior deduction lost', '$150', ease(P(t, K.convert + .4, .5)), C.block], ['= more taxable income', '$92,650', ease(P(t, K.convert + .8, .5))], ['10% × $14,200', '$1,420', ease(P(t, K.tax108, .5))], ['12% × $78,450', '$9,414', ease(P(t, K.tax108 + .5, .5))]], ['TOTAL · 11.7%', '$10,834', ease(P(t, K.tax108 + 1.0, .5)), C.navy], {w: 520}), {x: 1300, y: 150, op: ease(P(t, K.convert, .5))});
  s += T(1560, 800, t >= K.pct117 ? '11.7%' : '', {font: 'anton', size: 90, fill: GREEN, anchor: 'middle', op: ease(P(t, K.pct117, .5))});
  s += T(1560, 840, 'ON $92,500 MOVED', {size: 15, ls: 3, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, K.pct117 + .4, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.minus, K.check1 - .3, 'Rev. Proc. 2026-35: 2027 joint 12% bracket ends at $104,050. $92,500 converted + $150 of senior deduction lost (6¢ per $1 over $150,000) = $92,650 taxable.');
S28('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  s += G(R(0, 0, 900, 90, {fill: C.cream, rx: 8}) + T(24, 56, 'Form 1040 · line 15', {size: 28, fill: C.ink, weight: 900}) + T(876, 56, 'TAXABLE INCOME', {size: 18, ls: 3, fill: C.navy, anchor: 'end', weight: 900}), {x: 200, y: 260, op: ease(P(t, K.line15, .5))});
  s += T(200, 460, '$104,050', {font: 'anton', size: 90, fill: C.gold, op: ease(P(t, K.ends, .5))});
  s += T(200, 500, 'TOP OF 12% · JOINT', {size: 16, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.ends, .5))});
  s += T(760, 460, '$52,025', {font: 'anton', size: 90, fill: C.gold, op: ease(P(t, K.single, .5))});
  s += T(760, 500, 'SINGLE', {size: 16, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.single, .5))});
  s += T(200, 680, 'the difference is your room', {font: 'anton', size: 64, fill: GREEN, op: ease(P(t, K.yourroom, .5))});
  s += T(200, 750, 'before the two walls', {font: 'anton', size: 48, fill: C.block, op: ease(P(t, K.yourroom + 1.0, .5))});
  return s;
});

// ================= 2 · THE WALLS =================
S28('s2', 'wall1', (lt, t) => sectionCard(t, K.s2, 'Two', ['The walls']));
scene(K.wall1 - .2, K.wall2 - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'The first wall is quiet', ease(P(t, K.wall1, .4)));
  s += gate(640, 440, '$150,000', 'SENIOR DEDUCTION SHRINKS', P(t, K.shrink, .6), {col: AMBER, tag: t >= K.six ? '−6¢ PER $1 OVER' : ''});
  s += G(R(0, 0, 300, 120, {fill: C.cream, rx: 10}) + T(150, 50, '$152,500', {font: 'anton', size: 40, fill: C.navy, anchor: 'middle'}) + T(150, 92, t >= K.v150 ? 'DEDUCTION −$150' : 'WHERE THEY LANDED', {size: 14, ls: 3, fill: t >= K.v150 ? C.block : C.navy, anchor: 'middle', weight: 900}), {x: 200, y: 740 + 30 * (1 - ease(P(t, K.landed, .5))), op: ease(P(t, K.landed, .5))});
  s += T(200, 920, 'it starts $2,650 before the bracket ends', {font: 'anton', size: 36, fill: C.cream, op: ease(P(t, K.began, .5))});
  s += card('TO THE TOP OF 22% INSTEAD', [['Converted', t >= K.v200 ? '$200,236' : ''], ['The next slice', t >= K.slice ? '$107,736' : ''], ['Tax on that slice', t >= K.tax25 ? '$25,124' : '', t >= K.tax25 ? 'red' : null], ['Senior deduction lost', t >= K.lost66 ? '$6,614' : '', t >= K.lost66 ? 'red' : null]], P(t, K.top22, .5), {x: 1060, y: 300, w: 640});
  s += T(1060, 240, 'keep going and it isn\'t small', {font: 'anton', size: 40, fill: C.block, op: ease(P(t, K.keep, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.shrink, K.wall2 - .3, 'P.L. 119-21 §70103: senior deduction reduced by 6% of MAGI over $150,000 joint. Computed: $200,236 converted → deduction −$6,614; tax on the slice $25,124.');
scene(K.wall2 - .2, K.check2 - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'The second wall · Medicare', ease(P(t, K.wall2, .4)));
  s += gate(640, 440, '$224,000', 'JOINT INCOME · PART B GOES UP', P(t, K.line224, .6), {col: C.block, tag: t >= K.onedollar ? 'ONE DOLLAR OVER' : ''});
  s += T(200, 810, '$209.40', {font: 'anton', size: 64, fill: C.cream, op: ease(P(t, K.p209, .5))});
  s += T(470, 810, '→', {font: 'anton', size: 64, fill: C.gold, op: ease(P(t, K.p293, .5))});
  s += T(560, 810, '$293.10', {font: 'anton', size: 64, fill: C.block, op: ease(P(t, K.p293, .5))});
  s += T(200, 850, 'EACH · EVERY MONTH', {size: 15, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.p293, .5))});
  s += T(200, 950, '$2,009 a year for two', {font: 'anton', size: 44, fill: C.block, op: ease(P(t, K.v2009, .5))});
  // calendar flip 2027 -> 2029
  s += calendar(1060, 200, '2027', 'CONVERSION YEAR', P(t, K.y2029, .5));
  s += T(1400, 350, '→', {font: 'anton', size: 72, fill: C.gold, op: ease(P(t, K.y2029 + .6, .5))});
  s += calendar(1480, 200, '2029', 'PREMIUM YEAR', P(t, K.y2029 + .8, .5), {col: C.block, sub: 'TWO-YEAR LOOKBACK'});
  // SSA-44 list
  const lk = ease(P(t, K.ssa44, .5));
  s += G(R(0, 0, 720, 300, {fill: C.cream, rx: 10}) + T(24, 44, 'FORM SSA-44 · LIFE-CHANGING EVENTS', {size: 16, ls: 3, fill: C.navy, weight: 900}) + R(24, 60, 672, 3, {fill: C.navy}), {x: 1060, y: 520, op: lk});
  [['Retirement or work stoppage', true, K.events], ['Death of a spouse', true, K.events + .5], ['Divorce', true, K.events + 1.0], ['A Roth conversion', false, K.notlist]].forEach(([txt, ok, ts], i) => {
    const o2 = ease(P(t, ts, .4));
    s += T(1100, 620 + i * 50, txt, {size: 24, fill: ok ? C.ink : C.block, weight: 800, op: o2 * lk});
    s += T(1740, 620 + i * 50, ok ? '✓' : '✗', {font: 'anton', size: 34, fill: ok ? '#1E5A3B' : C.block, anchor: 'end', op: o2 * lk});
  });
  s += stamp(1560, 920, '25.2%', P(t, K.pct25, .5), {fill: C.block});
  s += T(1300, 940, t >= K.more22 ? 'vs 22% later' : '', {font: 'anton', size: 44, fill: C.cream, anchor: 'middle', op: ease(P(t, K.more22, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.line224, K.check2 - .3, 'CMS 2027 Part B (Nov 2026): $209.40 standard; $293.10 above $224,000 joint MAGI from two years earlier. SSA-44 lists the events that can waive it.');
S28('check2', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours · three lines', ease(P(t, K.check2, .4)));
  s += T(200, 300, 'last year\'s income + the conversion, read against:', {size: 30, fill: C.cream, weight: 700, op: ease(P(t, K.check2 + .4, .5))});
  [['$104,050', 'THE BRACKET', GREEN, K.l1], ['$150,000', 'THE DEDUCTION', AMBER, K.l2], ['$224,000', 'MEDICARE', C.block, K.l3]].forEach(([v, lab, col, ts], i) => {
    const o2 = ease(P(t, ts, .5));
    s += T(200 + i * 560, 480, v, {font: 'anton', size: 80, fill: col, op: o2});
    s += T(200 + i * 560, 520, lab, {size: 16, ls: 4, fill: C.cream, weight: 900, op: o2});
  });
  s += T(200, 720, 'the number you want usually stops at the first one', {font: 'anton', size: 48, fill: C.gold, op: ease(P(t, K.stops, .5))});
  return s;
});

// ================= 3 · THE CLOCK =================
S28('s3', 'why', (lt, t) => sectionCard(t, K.s3, 'Three', ['The clock']));
scene(K.why - .2, K.back85 - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'Why pay early · the room closes', ease(P(t, K.why, .4)));
  // growth bar
  const gk = ease(P(t, K.at75, 1.4));
  s += T(200, 230, '$1,000,000 at 66', {size: 20, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.at75, .5))});
  s += R(200, 250, 1000, 40, {fill: STEEL, rx: 8, op: ease(P(t, K.at75, .5))});
  s += R(200, 250, 1000 * (0.645 + 0.355 * gk), 40, {fill: C.gold, rx: 8, op: ease(P(t, K.at75, .5))});
  s += T(1230, 282, fmK(countTo(t, K.v155, 1551328)), {font: 'anton', size: 44, fill: C.gold, op: ease(P(t, K.v155, .4))});
  s += T(1230, 318, 'AT 75 · 5% A YEAR', {size: 14, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.v155, .5))});
  s += envelope(200, 360, 'REQUIRED WITHDRAWAL', 'AGE 75 · ÷ 24.6', P(t, K.rmd, .6), {w: 420});
  s += T(680, 470, fmK(countTo(t, K.rmd, 63062)), {font: 'anton', size: 90, fill: C.block, op: ease(P(t, K.rmd, .4))});
  s += T(680, 510, 'WHETHER THEY NEED IT OR NOT', {size: 15, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.rmd + .5, .5))});
  s += T(680, 590, 'it fills the 12% room by itself', {font: 'anton', size: 40, fill: AMBER, op: ease(P(t, K.fills, .5))});
  // survivor
  const sk = ease(P(t, K.dies, .5));
  s += G(R(0, 0, 1520, 150, {fill: '#1B2A48', rx: 12}), {x: 200, y: 680, op: sk});
  s += T(230, 740, 'THEN ONE SPOUSE DIES · THE SURVIVOR FILES SINGLE', {size: 16, ls: 3, fill: C.gold, weight: 900, op: sk});
  s += T(230, 800, '22% starts at $52,025', {font: 'anton', size: 48, fill: C.cream, op: ease(P(t, K.single22, .5))});
  s += T(1100, 800, 'same withdrawal · 22%… or 24%', {font: 'anton', size: 44, fill: C.block, op: ease(P(t, K.same22, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.at75, K.back85 - .3, 'Computed: $1,000,000 × 1.05^9 = $1,551,328 at 75; Uniform Lifetime divisor 24.6 → $63,062. RMD age 75 if born 1960+ (SECURE 2.0). Single 22% from $52,025.');
scene(K.back85 - .2, K.fineprint - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'Nine years of room', ease(P(t, K.back85, .4)));
  // nine slices stacking
  const nk = P(t, K.nine, 1.8);
  for (let i = 0; i < 9; i++) { const k = ease(clamp(nk * 9 - i, 0, 1)); if (k > 0) s += G(R(0, 0, 420, 44, {fill: GREEN, rx: 6}) + T(210, 30, '$92,500 · YEAR ' + (i + 1), {size: 15, ls: 3, fill: C.navy, anchor: 'middle', weight: 900}), {x: 200, y: 640 - i * 52 - 20 * (1 - k), op: k}); }
  s += T(200, 790, fmK(countTo(t, K.v832, 832500)), {font: 'anton', size: 72, fill: GREEN, op: ease(P(t, K.v832, .4))});
  s += T(200, 830, 'MOVED · 66 TO 74', {size: 15, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.v832, .5))});
  s += G(ledger('THE SAME $832,500, TAXED', [['Now · 11.7%', '$97,506', ease(P(t, K.taxnow, .5)), '#1E5A3B'], ['Later · 22%', '$183,150', ease(P(t, K.taxlater, .5)), C.block], ['Later · 24% · a widow', '$199,800', ease(P(t, K.at24, .5)), C.block]], ['THE DIFFERENCE', '$85,644', ease(P(t, K.taxlater + .8, .5)), C.navy], {w: 640}), {x: 1060, y: 200});
  s += T(1060, 700, 'same rate both times: no gain', {font: 'anton', size: 40, fill: C.cream, op: ease(P(t, K.samerate, .5))});
  s += T(1060, 770, 'the whole gain is the rate', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.gain, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.nine, K.fineprint - .3, 'Computed: 9 × $92,500 = $832,500; 9 × $10,834 = $97,506 (11.7%); at 22% $183,150; at 24% $199,800. Before growth; equal rates = a wash.');
scene(K.fineprint - .2, K.f3 - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'The fine print · it cannot be undone', ease(P(t, K.fineprint, .4)));
  s += T(200, 220, 'no reversing a conversion since 2018', {size: 24, ls: 2, fill: C.block, weight: 800, op: ease(P(t, K.undone, .5))});
  s += listAt(t, null, [[K.f1, 'Pay the tax from money outside the IRA'], [K.f2, 'Taking required withdrawals? That year\'s comes out first']], {y: 300, size: 36, gap: 300, numbered: true});
  // withholding split bar
  const wk = ease(P(t, K.withhold, .8));
  s += T(310, 430, 'IF 20% IS WITHHELD FROM THE $92,500', {size: 15, ls: 3, fill: C.gold, weight: 900, op: wk});
  s += R(310, 445, 925 * wk, 56, {fill: GREEN, rx: 8});
  s += R(310 + 740 * wk, 445, 185 * wk, 56, {fill: C.block, rx: 8});
  s += T(320, 560, fmK(countTo(t, K.v74, 74000)) + ' lands in the Roth', {font: 'anton', size: 40, fill: GREEN, op: ease(P(t, K.v74, .4))});
  s += T(1235, 560, '$18,500 withheld', {font: 'anton', size: 32, fill: C.block, anchor: 'end', op: ease(P(t, K.v74 + .4, .4))});
  s += T(320, 585, 'THE WITHHELD PART NEVER GETS THE TAX-FREE GROWTH', {size: 15, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.never, .5))});
  s += T(310, 740, 'the RMD can\'t be converted', {font: 'anton', size: 40, fill: C.block, op: ease(P(t, K.first, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.f1, K.f3 - .3, 'TCJA §13611: no undoing a conversion after 2017. Treas. Reg. §1.408A-4 Q&A-6: the year\'s RMD comes out before any conversion. Withholding is a distribution.');
scene(K.f3 - .2, K.check3 - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'Three · the clock', ease(P(t, K.f3, .4)));
  s += bigline(t, K.anytime, 260, 'converted dollars: out any time, no tax', GREEN, 40);
  s += bigline(t, K.earnings, 330, 'the earnings: tax-free after two things', C.cream, 40);
  s += G(pill(0, 0, 'age 59½', {size: 26, fill: C.cream}), {x: 200, y: 380, op: ease(P(t, K.age595, .5))});
  s += G(pill(0, 0, 'five tax years since your first Roth', {size: 26, fill: C.cream}), {x: 480, y: 380, op: ease(P(t, K.fiveyears, .5))});
  s += calendar(200, 520, '2027', 'FIRST ROTH · OPENED', P(t, K.open2027, .5), {sub: 'CLOCK STARTS JAN 1'});
  s += T(560, 670, '→', {font: 'anton', size: 90, fill: C.gold, op: ease(P(t, K.jan2032, .5))});
  s += calendar(680, 520, '2032', 'EARNINGS TAX-FREE', P(t, K.jan2032, .5), {col: '#1E5A3B', sub: 'FROM JANUARY 1'});
  s += T(1060, 640, 'January 1, not the day you signed', {font: 'anton', size: 44, fill: C.cream, op: ease(P(t, K.notsigned, .5))});
  s += T(1060, 710, 'EVEN A DECEMBER CONVERSION COUNTS FOR THE WHOLE YEAR', {size: 15, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.notsigned + .6, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.anytime, K.check3 - .3, 'IRC §408A(d)(2): earnings are qualified after age 59½ and five tax years from Jan 1 of the year of the first Roth contribution or conversion. Pub 590-B.');
S28('check3', 'close', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check3, .4)));
  s += T(200, 330, 'the year you first put a dollar in any Roth IRA', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.check3 + .4, .5))});
  s += T(200, 470, '+ 5', {font: 'anton', size: 120, fill: C.gold, op: ease(P(t, K.addfive, .5))});
  s += T(200, 620, 'that\'s your date', {font: 'anton', size: 72, fill: GREEN, op: ease(P(t, K.yourdate, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.close - .2, K.subscribe - .2, (lt, t) => {
  let s = studyBg();
  s += kicker(200, 130, 'Three numbers', ease(P(t, K.close, .4)));
  s += cabinet(1420, 330, 1, {topAmt: '', botAmt: '', open: 0, openBot: 0});
  s += listAt(t, null, [[K.c1, 'The room · to the top of 12%'], [K.c2, 'The walls · $150,000 and $224,000'], [K.c3, 'The clock · five Januaries']], {y: 230, size: 40, gap: 90, numbered: true});
  s += T(200, 620, 'the tax inside a traditional IRA isn\'t optional', {font: 'anton', size: 44, fill: C.cream, op: ease(P(t, K.notoptional, .5))});
  s += T(200, 690, 'the only choice is the year', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.year, .5))});
  s += T(200, 740, 'AND THE YEAR SETS THE RATE', {size: 16, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.year + .8, .5))});
  s += T(200, 860, 'A fee-only fiduciary or a CPA can run this with your actual return, before December.', {size: 26, fill: C.cream, weight: 700, op: ease(P(t, K.fiduciary, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR28, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 420, 900, '#FFB347', .12, {squash: .7});
  s += `<g transform="translate(960 540) scale(1.04) translate(-960 -560)">${Blur(studyBg(), 6, .4)}</g>`;
  s += R(0, 0, 1920, 1080, {fill: '#071328', op: .55});
  const su = ease(P(t, K.subscribe, .5)) * (1 - ease(P(t, K.tagline - .6, .5)));
  s += T(960, 300, 'Subscribe, so the next one finds you.', {size: 54, anchor: 'middle', weight: 900, op: su});
  s += T(960, 390, 'New numbers every Tuesday and Friday.', {size: 44, anchor: 'middle', weight: 700, fill: C.gold, op: su * ease(P(t, K.cadence, .4))});
  s += T(960, 300, 'Will your money last', {size: 96, anchor: 'middle', weight: 900, op: ease(P(t, K.tagline - .3, .6))});
  s += T(960, 420, 'as long as you do?', {size: 96, anchor: 'middle', weight: 900, fill: C.gold, op: ease(P(t, K.tagline + .4, .6))});
  return s;
});

// ================= POLISH =================
hero(K.v85, K.premise - .3, {cx: 480, cy: 800, s1: 1.04, r: 600});
hero(K.v925, K.check1 - .3, {cx: 500, cy: 400, s1: 1.04, r: 600});
hero(K.pct25, K.check2 - .3, {cx: 1500, cy: 900, s1: 1.04, r: 560});
hero(K.taxlater, K.fineprint - .3, {cx: 1380, cy: 400, s1: 1.04, r: 600});
chapters([['The room', K.s1], ['The walls', K.s2], ['The clock', K.s3]], K.premise, K.close - .3,
  {hide: [[K.moves, K.check1], [K.wall1, K.check2], [K.why, K.check3]]});
window.SWELLS = [K.v85, K.v925, K.pct25, K.rmd, K.taxlater, K.jan2032, K.tagline];
window.DIP = [K.pct25, K.pct25 + 4.0];
