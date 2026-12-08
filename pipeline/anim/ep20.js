// Episode 20 — The Reverse Mortgage Fine Print: $500,000 house, $101,000 in hand, $535,000 owed. The Fine Print.
// Times from K (ep20/cues.js). Worlds: a kitchen table with the house deed and a check; HUD's factor table; the fee
// ledger and the 60% gate; the balance curve against the house line; five "due" cards.
const kt = c => typeof c === 'number' ? c : K[c];
function S20(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }

// ---------------- props ----------------
function tableBg() {
  let s = wallBg('#07111F');
  s += glow(960, 700, 1300, '#FFD27A', .10, {squash: .3});
  s += R(0, 700, 1920, 380, {fill: '#3A2A1E'}) + R(0, 700, 1920, 6, {fill: '#5A4330'});
  for (let i = 0; i < 9; i++) s += R(0, 720 + i * 40, 1920, 1.5, {fill: '#2C2016', op: .6});
  return s;
}
// a little house 260x220 at origin; value under it
function house(val, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = `<path d="M130 10 L250 110 L220 110 L220 210 L40 210 L40 110 L10 110 Z" fill="${o.col || '#DCE8F5'}" stroke="#9FB0D0" stroke-width="5" stroke-linejoin="round"/>`;
  s += R(100, 140, 60, 70, {fill: C.navy, rx: 4}) + R(60, 130, 30, 30, {fill: C.gold, rx: 3}) + R(170, 130, 30, 30, {fill: C.gold, rx: 3});
  if (o.slice > 0) s += R(40, 210 - 100 * o.slice, 180, 100 * o.slice, {fill: C.gold, op: .9}) + R(100, Math.max(140, 210 - 100 * o.slice), 60, 70 - Math.max(0, 140 - (210 - 100 * o.slice)), {fill: C.navy, rx: 4});
  if (val) s += T(130, 262, val, {font: 'anton', size: 44, fill: o.valCol || C.cream, anchor: 'middle'});
  if (o.cap) s += T(130, 296, o.cap, {size: 16, ls: 3, fill: C.gold, anchor: 'middle', weight: 900});
  return G(s, {op: e});
}
// a check 560x240 at origin
function check(payee, amount, memo, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 560, 240, {fill: '#EAF2E6', rx: 8, stroke: '#9FB0A0', sw: 3});
  s += T(24, 40, 'REVERSE MORTGAGE · DISBURSEMENT', {size: 14, ls: 3, fill: C.navy, weight: 900});
  s += T(24, 96, 'PAY TO', {size: 14, ls: 3, fill: C.dim, weight: 900}) + T(110, 98, payee, {size: 26, fill: C.ink, weight: 800});
  s += R(24, 112, 512, 2, {fill: '#9FB0A0'});
  s += T(536, 180, amount, {font: 'anton', size: 64, fill: C.ink, anchor: 'end'});
  s += T(24, 220, memo, {size: 16, fill: C.dim, weight: 800});
  return G(s, {x: o.x, y: (o.y || 0) + 40 * (1 - e), r: o.r, op: e});
}
// loan statement page 560x300
function page(title, rows, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 560, H0 = o.h || (90 + rows.length * 52);
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 6}) + R(0, 0, W0, 50, {fill: C.navy, rx: 6}) + R(0, 36, W0, 14, {fill: C.navy});
  s += T(22, 33, title, {size: 16, ls: 3, fill: C.gold, weight: 900});
  if (o.pg) s += T(W0 - 22, 33, o.pg, {size: 13, ls: 2, fill: C.cream, anchor: 'end', weight: 800});
  let y = 90;
  rows.forEach(([lab, val, hot]) => {
    if (hot) s += R(12, y - 28, W0 - 24, 44, {fill: hot === 'red' ? '#F6D5D0' : '#F7E7B5', rx: 6});
    s += T(26, y, lab, {size: 20, fill: C.ink, weight: 800});
    if (val) s += T(W0 - 26, y + 2, val, {font: 'anton', size: hot === 'red' ? 36 : 28, fill: hot === 'red' ? C.block : C.ink, anchor: 'end'});
    y += 52;
  });
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), r: o.r, op: e});
}
// HUD factor table: ages rows × rates cols; hi = [rowIdx, colIdx] highlighted with kh
function plfTable(k, hi, kh, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const ages = ['62', '65', '70', '75', '80'], rates = ['5.5%', '7.0%', '8.5%'];
  const F = [['—', '0.312', '—'], ['0.403', '0.333', '0.276'], ['—', '0.370', '—'], ['0.467', '0.400', '0.343'], ['—', '0.446', '—']];
  const cw = 130, rh = 56, x0 = 150;
  let s = R(0, 0, x0 + rates.length * cw + 20, 140 + (ages.length + 1) * rh, {fill: C.cream, rx: 8});
  s += T(20, 40, 'HUD · PRINCIPAL LIMIT FACTORS', {size: 15, ls: 3, fill: C.ink, weight: 900}) + R(20, 52, x0 + rates.length * cw - 20, 3, {fill: C.ink});
  s += T(20, 100, 'AGE', {size: 14, ls: 3, fill: C.dim, weight: 900}) + T(x0 + rates.length * cw / 2 + 10, 76, 'EXPECTED RATE', {size: 12, ls: 3, fill: C.dim, anchor: 'middle', weight: 900});
  rates.forEach((r, j) => s += T(x0 + j * cw + cw / 2, 100, r, {size: 20, fill: C.ink, anchor: 'middle', weight: 900}));
  ages.forEach((a, i) => {
    const y = 110 + (i + 1) * rh;
    s += T(20, y, a, {size: 24, fill: C.ink, weight: 900});
    rates.forEach((r, j) => {
      const hot = hi && hi[0] === i && hi[1] === j ? ease(kh) : (o.hi2 && o.hi2[0] === i && o.hi2[1] === j ? ease(o.kh2 || 0) : 0);
      if (hot > 0) s += R(x0 + j * cw + 6, y - 34, cw - 12, 46, {fill: C.gold, rx: 6, op: hot});
      s += T(x0 + j * cw + cw / 2, y, F[i][j], {font: 'anton', size: 26, fill: F[i][j] === '—' ? '#B0B6C0' : C.ink, anchor: 'middle'});
    });
  });
  return G(s, {op: e});
}
// the 60% gate: bar 900 wide at origin
function gate(k, o = {}) {
  if (k <= 0) return ''; const e = ease(k), w = 900;
  let s = T(0, -16, 'PRINCIPAL LIMIT · $200,000', {size: 16, ls: 4, fill: C.gold, weight: 900});
  s += R(0, 0, w, 64, {fill: '#2B3447', rx: 10});
  const g = ease(o.k60 || 0);
  s += R(0, 0, w * .6 * g, 64, {fill: C.gold, rx: 10});
  if (g > 0) s += T(16, 42, '60% · year one · $120,000', {size: 22, fill: C.navy, weight: 900, op: g});
  const f = ease(o.kfee || 0);
  if (f > 0) s += R(w * .6 - w * .095 * f, 0, w * .095 * f, 64, {fill: C.block, rx: 4}) + T(w * .6 - 10, -16, '− $19,000 fees', {size: 16, ls: 2, fill: '#F2A79E', anchor: 'end', weight: 900, op: f});
  const r = ease(o.krest || 0);
  if (r > 0) s += T(w * .8, 42, 'the rest waits · $80,000', {size: 20, fill: '#9FB0D0', anchor: 'middle', weight: 800, op: r});
  s += R(w * .6 - 3, -10, 6, 84, {fill: C.cream, op: g});
  return G(s, {op: e});
}
// balance curve: plot area 1000x480 at origin (bottom-left baseline). kB balance draw 0..1, kH house draw
function curve(kB, kH, o = {}) {
  const W0 = 1000, H0 = 480, yrs = 20, ymax = 950000;
  const X = y => (y / yrs) * W0, Y = v => -(v / ymax) * H0;
  let s = R(0, -H0, W0, H0, {fill: '#0E1A33', rx: 10, op: .6});
  for (let v = 250000; v < ymax; v += 250000) s += R(0, Y(v), W0, 1.5, {fill: '#2E4062'}) + T(-14, Y(v) + 8, fm(v), {size: 16, fill: '#9FB0D0', anchor: 'end', weight: 800});
  for (let y = 0; y <= yrs; y += 5) s += T(X(y), 30, 'yr ' + y, {size: 16, fill: '#9FB0D0', anchor: 'middle', weight: 800});
  const bal = y => 120000 * Math.pow(1 + .075 / 12, 12 * y), hse = y => 500000 * Math.pow(1.03, y);
  const path = (f, k, col, w) => {
    if (k <= 0) return ''; const n = Math.max(2, Math.round(80 * ease(k))); let d = '';
    for (let i = 0; i <= n; i++) { const y = yrs * ease(k) * i / n; d += (i ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Y(f(y)).toFixed(1) + ' '; }
    return `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  };
  s += path(hse, kH, '#7CD9A5', 6) + path(bal, kB, C.block, 9);
  if (kH > 0) s += T(X(20) - 10, Y(hse(20 * ease(kH))) - 18, 'house @ 3%', {size: 18, fill: '#7CD9A5', anchor: 'end', weight: 900, op: ease(kH)});
  // markers
  (o.marks || []).forEach(([yr, lab, k]) => { if (k > 0) { const e = ease(k); s += `<circle cx="${X(yr)}" cy="${Y(bal(yr))}" r="${10 * e}" fill="${C.gold}"/>` + T(X(yr), Y(bal(yr)) - 24, lab, {font: 'anton', size: 30, fill: C.gold, anchor: 'middle', op: e}); } });
  return s;
}
// due card 300x200
function dueCard(n, title, sub, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 330, 210, {fill: '#1B2A48', rx: 16, stroke: o.hot ? C.block : '#2E4062', sw: 4});
  s += `<circle cx="40" cy="44" r="26" fill="${C.block}"/>` + T(40, 56, String(n), {font: 'anton', size: 34, fill: C.cream, anchor: 'middle'});
  s += T(80, 54, title, {size: 17, ls: 1, fill: C.gold, weight: 900});
  sub.forEach((l, i) => s += T(20, 110 + i * 32, l, {size: 20, fill: C.cream, weight: 800}));
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), s: lerp(.9, 1, e) * (o.s || 1), op: e});
}

// ================= COLD OPEN =================
scene(0, K.contract - .2, (lt, t) => {
  let s = tableBg() + glow(1300, 520, 900, '#FFD27A', .12, {squash: .7});
  const hk = ease(P(t, K.open, .7));
  s += shadow(1480, 800, 240, 16, .45 * hk);
  s += G(house('$500,000', hk, {cap: 'PAID OFF'}), {x: 1350, y: 480, s: 1.1});
  s += check('the homeowner', fm(countTo(t, K.v101, 101000, 1.2)), 'first twelve months · lump sum', P(t, K.pays, .6), {x: 200, y: 330, r: -2});
  s += T(200, 290, 'YEAR ONE', {size: 24, ls: 5, fill: C.gold, weight: 900, op: ease(P(t, K.pays, .5))});
  // 20 years later
  const tw = ease(P(t, K.twenty, .5));
  s += T(200, 650, 'TWENTY YEARS LATER', {size: 24, ls: 5, fill: C.cream, weight: 900, op: tw});
  const v = countTo(t, K.v535, 535298, 1.2);
  if (v > 0) s += T(200, 820, fm(v), {font: 'anton', size: 170, fill: C.block, op: P(t, K.v535, .2)});
  s += T(206, 880, 'OWED AGAINST THE HOUSE', {size: 28, ls: 5, fill: C.cream, weight: 900, op: ease(P(t, K.v535 + 1.0, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v101, K.contract - .3, 'Computed: age 75, $500,000 home, HUD factor 0.400 at a 7% expected rate; $19,000 financed costs; 7.5% compounding. Example, not a quote.');

// ================= PREMISE =================
S20('contract', 's1', (lt, t) => {
  let s = kicker(200, 170, 'Read the way the lender reads it', ease(P(t, K.lender, .4)));
  const tok = (x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };
  s += tok(200, K.tok1, 'THE FACTOR', 'how big the slice is');
  s += tok(700, K.tok2, 'THE FEES', 'what comes off the top');
  s += tok(1200, K.tok3, 'THE CLOCK', 'what grows while you wait');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.premise, .4)) * (1 - ease(P(t, K.premise + 5, .5)))});
  s += listAt(t, null, [[K.check, 'how a house turns into a check'], [K.check + 1.2, 'what the check costs'], [K.fivethings, 'the five things that make it due']], {y: 640, size: 36, gap: 80, numbered: false});
  return s;
});

// ================= 1 · THE FACTOR =================
S20('s1', 'notlend', (lt, t) => sectionCard(t, K.s1, 'One', ['The factor']));
scene(K.notlend - .2, K.check1 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(700, 520, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'Not your house · a slice of it', ease(P(t, K.notlend, .4)));
  // house with growing slice
  const sl = ease(P(t, K.slice, .8)) * .4;
  s += G(house('$500,000', ease(P(t, K.notlend, .5)), {slice: sl, id: 1}), {x: 1480, y: 220, s: 1.0});
  s += T(1610, 540, 'the slice', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, K.slice + .6, .5))});
  // the table
  s += G(plfTable(P(t, K.table, .6), [3, 1], P(t, K.factor400, .6), {hi2: [1, 1], kh2: P(t, K.at65, .6)}), {x: 200, y: 200});
  s += T(200, 720, 'row: age of the youngest borrower', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.age, .5))});
  s += T(200, 760, 'column: expected rate = 10-yr Treasury + lender margin', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.exprate, .5))});
  s += G(pill(0, 0, 'Dec 2026 · 10-yr Treasury ≈ 5% · + 2 pts ≈ 7%', {size: 22, fill: C.cream}), {x: 200, y: 800, op: ease(P(t, K.dec26, .5))});
  // the arithmetic
  const ex = ease(P(t, K.example, .5));
  s += T(800, 260, 'AGE 75 · $500,000 · 7%', {size: 20, ls: 4, fill: C.gold, weight: 900, op: ex});
  s += T(800, 320, 'HUD: the average borrower is almost 75', {size: 20, fill: '#9FB0D0', weight: 800, op: ease(P(t, K.avg75, .5))});
  const tm = ease(P(t, K.times, .5));
  s += T(800, 420, '$500,000  ×  0.400', {font: 'anton', size: 48, fill: C.cream, op: tm});
  const v = countTo(t, K.pl200, 200000, 1.0);
  if (v > 0) s += T(800, 560, fm(v), {font: 'anton', size: 130, fill: C.gold, op: P(t, K.pl200, .2)});
  s += T(804, 610, 'PRINCIPAL LIMIT · THE WHOLE SLICE', {size: 22, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.wholeslice, .5))});
  s += T(1100, 680, 'not $500,000', {size: 30, fill: C.block, weight: 900, op: ease(P(t, K.not500, .5))}) + redStrike20(1100, 670, 200, P(t, K.not500 + .3, .4));
  // at 65
  const a65 = ease(P(t, K.at65, .5));
  s += G(pill(0, 0, 'same house at 65 · 0.333 · $166,500', {size: 24, fill: '#2B3447', ink: C.cream}), {x: 900, y: 760, op: a65});
  // the cap
  const cp = ease(P(t, K.cap, .5));
  s += T(900, 860, 'HUD counts at most', {size: 22, fill: C.cream, weight: 800, op: cp}) + T(1130, 866, fm(countTo(t, K.v1283, 1283100, 1.0)), {font: 'anton', size: 44, fill: C.gold, op: ease(P(t, K.v1283, .3))}) + T(900, 900, 'of value in 2027 · a bigger house gets no bigger loan', {size: 20, fill: '#9FB0D0', weight: 800, op: ease(P(t, K.bigger, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
function redStrike20(x, y, w, k) { return k <= 0 ? '' : R(x, y - 4, w * ease(k), 8, {fill: '#E0452E', rx: 4, op: .9}); }
source(K.table, K.check1 - .3, 'Sources: HUD principal limit factor table (ML 2017-12, FY2025 actuarial review); HUD No. 26-103 (2027 limit); Fed H.15 10-yr Treasury');
S20('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  s += page('LOAN QUOTE · HECM', [['Maximum claim amount', '$______', 0], ['Expected interest rate', '____ %', 0], ['Principal limit factor', '0.___', 'gold'], ['Principal limit', '$______', 0]], P(t, K.check1, .6), {x: 200, y: 250, r: -1.5});
  s += listAt(t, null, [[K.check1 + .6, 'Ask for the principal limit factor on the quote'], [K.check1 + 2.0, 'A number like 0.400 · it is why the check is smaller than the house']], {y: 300, size: 28, gap: 130, x: 860, numbered: true});
  return s;
});

// ================= 2 · THE FEES =================
S20('s2', 'limit', (lt, t) => sectionCard(t, K.s2, 'Two', ['The fees']));
scene(K.limit - .2, K.s3 - .2, (lt, t) => {
  let s = tableBg() + glow(600, 520, 900, '#FFD27A', .11, {squash: .7});
  s += kicker(200, 130, 'Off the top · before the first dollar', ease(P(t, K.limit, .4)));
  const rows = [['FHA premium · 2% of $500,000', '− $10,000', P(t, K.v10k, .5), C.block], ['Origination fee · HUD cap', '− $6,000', P(t, K.v6k, .5), C.block], ['Closing · appraisal, title, recording', '− $3,000', P(t, K.v3k, .5), C.block]];
  s += shadow(510, 640, 320, 16, .45 * ease(P(t, K.limit, .5)));
  s += G(ledger('PRINCIPAL LIMIT · $200,000', rows, ['NET TO YOU', fm(lerp(200000, 181000, ease(P(t, K.v181, .8)))), P(t, K.v19k, .5), C.ink], {w: 620}), {x: 200, y: 200, r: -1});
  s += T(200, 650, 'financed · they come out of the loan, not your pocket', {size: 20, fill: '#9FB0D0', weight: 800, op: ease(P(t, K.paysown, .5))});
  const v19 = countTo(t, K.v19k, 19000, .8);
  if (v19 > 0) s += T(860, 400, '− ' + fm(v19), {font: 'anton', size: 120, fill: C.block, op: P(t, K.v19k, .2)});
  s += T(864, 450, 'GONE BEFORE THE FIRST DOLLAR REACHES YOU', {size: 20, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.v19k + .8, .5))});
  // the gate
  s += kicker(860, 560, 'The line most people miss', ease(P(t, K.miss, .4)));
  s += G(gate(P(t, K.sixty, .6), {k60: P(t, K.v120, .8), kfee: P(t, K.subtract, .6), krest: P(t, K.rest, .5)}), {x: 860, y: 620});
  s += T(860, 740, 'adjustable-rate HECM · first twelve months', {size: 20, fill: '#9FB0D0', weight: 800, op: ease(P(t, K.sixty + .6, .5))});
  const v = countTo(t, K.v101b, 101000, 1.0);
  if (v > 0) s += T(860, 900, fm(v), {font: 'anton', size: 150, fill: C.gold, op: P(t, K.v101b, .2)});
  s += T(864, 950, 'IN CASH · YEAR ONE', {size: 24, ls: 5, fill: C.cream, weight: 900, op: ease(P(t, K.v101b + 1.0, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.mip, K.s3 - .3, 'Sources: HUD HECM page (MIP 2% / 0.5%); 24 CFR 206.31 (origination cap $6,000); 206.25 (first-year 60% limit). $3,000 closing is an example.');

// ================= 3 · THE CLOCK =================
S20('s3', 'nopay', (lt, t) => sectionCard(t, K.s3, 'Three', ['The clock']));
scene(K.nopay - .2, K.check3 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(900, 500, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'No payment · so the balance grows', ease(P(t, K.nopay, .4)));
  s += T(200, 190, 'interest + 0.5% insurance, added to the loan every month', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.interest, .5))});
  // starting balance card
  const st = ease(P(t, K.start120, .5));
  s += G(R(0, 0, 360, 110, {fill: '#1B2A48', rx: 14}) + T(20, 40, 'STARTING BALANCE', {size: 16, ls: 3, fill: C.gold, weight: 900}) + T(20, 90, '$101,000 + $19,000 = $120,000', {size: 22, fill: C.cream, weight: 800}), {x: 200, y: 230, op: st});
  s += G(pill(0, 0, '7% note + 0.5% MIP = 7.5%, monthly', {size: 22, fill: C.cream}), {x: 600, y: 270, op: ease(P(t, K.rate75, .5))});
  // the curve
  const kB = Math.max(P(t, K.y10, 1.2) * .5, P(t, K.y15, 1.2) * .75, P(t, K.y20, 1.2));
  s += G(curve(kB, P(t, K.quiet, 1.5), {marks: [[10, '$253,448', P(t, K.y10 + .6, .5)], [15, '$368,334', P(t, K.y15 + .6, .5)], [20, '$535,298', P(t, K.y20 + .6, .5)]]}), {x: 320, y: 880});
  s += T(1340, 880, 'more than the house was worth the day you signed', {size: 20, fill: C.block, weight: 900, op: ease(P(t, K.morethan, .5)) * (1 - ease(P(t, K.quiet, .4)))});
  s += T(1340, 880, 'house ≈ $903,000 at 3% · still equity', {size: 20, fill: '#7CD9A5', weight: 900, op: ease(P(t, K.v900, .5)) * (1 - ease(P(t, K.fair, .4)))});
  s += G(pill(0, 0, '$101,000 taken · $535,000 of equity spent', {size: 22, fill: C.block, ink: C.cream}), {x: 1340, y: 930, op: ease(P(t, K.cost535, .5)) * (1 - ease(P(t, K.fair, .4)))});
  // fair side
  const fr = ease(P(t, K.fair, .5));
  s += G(R(0, 0, 500, 330, {fill: '#13331F', rx: 16}) + T(30, 50, 'TO BE FAIR · SAME PAGE', {size: 18, ls: 4, fill: '#7CD9A5', weight: 900})
    + T(30, 120, 'NON-RECOURSE', {size: 22, fill: C.cream, weight: 900, op: ease(P(t, K.nonrecourse, .5))}) + T(30, 156, 'never owe more than the balance or', {size: 20, fill: C.cream, weight: 800, op: ease(P(t, K.nonrecourse, .5))}) + T(30, 186, '95% of the appraised value', {size: 20, fill: '#7CD9A5', weight: 900, op: ease(P(t, K.v95, .5))})
    + T(30, 246, 'THE UNUSED LINE GROWS', {size: 22, fill: C.cream, weight: 900, op: ease(P(t, K.locgrow, .5))}) + T(30, 282, '$80,000 → about $169,000 in ten years', {size: 20, fill: '#7CD9A5', weight: 900, op: ease(P(t, K.v169, .5))}) + T(30, 312, 'the lender cannot freeze it', {size: 18, fill: C.cream, weight: 800, op: ease(P(t, K.freeze, .5))}), {x: 1380, y: 420, op: fr});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.interest, K.check3 - .3, 'Computed: $120,000 at 7.5% monthly; house at 3%/yr. Sources: 24 CFR 206.125 (95% of appraised value); HUD counseling protocol (line growth)');
S20('check3', 's4', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check3, .4)));
  s += page('AMORTIZATION SCHEDULE', [['Year 1 · loan balance', '$______', 0], ['Year 5 · loan balance', '$______', 0], ['Year 10 · loan balance', '$______', 'gold'], ['Year 20 · loan balance', '$______', 'red']], P(t, K.check3, .6), {x: 200, y: 250, r: -1.5});
  s += T(200, 620, 'required before closing', {size: 22, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.check3 + .4, .5))});
  s += listAt(t, null, [[K.check3 + .6, 'The lender must give you an amortization schedule'], [K.y10y20, 'Find the year-10 and year-20 balances'], [K.y10y20 + 1.6, 'That is the clock, in your numbers']], {y: 300, size: 28, gap: 130, x: 860, numbered: true});
  return s;
});

// ================= 4 · FIVE THINGS THAT MAKE IT DUE =================
S20('s4', 'c1', (lt, t) => sectionCard(t, K.s4, 'Four', ['Five things', 'that make it due']));
scene(K.c1 - .2, K.fits - .2, (lt, t) => {
  let s = tableBg() + glow(960, 480, 1100, '#FFD27A', .10, {squash: .6});
  s += kicker(200, 130, 'Each one stands alone', ease(P(t, K.c1, .4)));
  s += dueCard(1, 'TAXES · INSURANCE', ['property taxes, insurance,', 'association dues: still yours', 'miss them → default'], P(t, K.c1, .6), {x: 130, y: 220});
  s += G(pill(0, 0, 'fail the financial assessment → a set-aside shrinks your check', {size: 20, fill: C.cream}), {x: 130, y: 460, op: ease(P(t, K.lesa, .5))});
  s += dueCard(2, 'RESIDENCE', ['must stay your principal', 'residence', 'certified every year'], P(t, K.c2, .6), {x: 480, y: 220});
  s += dueCard(3, 'TWELVE MONTHS', ['away 12 consecutive', 'months (a nursing home)', '→ the loan is due'], P(t, K.c3, .6), {x: 830, y: 220, hot: true});
  s += dueCard(4, 'THE SPOUSE', ['not on the loan? must be', 'an eligible non-borrowing', 'spouse at closing'], P(t, K.c4, .6), {x: 1180, y: 220});
  s += T(1180, 470, 'married later · added later: no right to stay', {size: 20, fill: C.block, weight: 900, op: ease(P(t, K.later, .5))});
  s += dueCard(5, 'THE EXIT', ['last borrower dies →', 'due within 30 days', '+90-day extensions'], P(t, K.c5, .6), {x: 1530, y: 220, hot: true});
  // months strip for #3
  const aw = ease(P(t, K.away, .5));
  s += T(200, 600, 'MONTHS AWAY', {size: 18, ls: 4, fill: C.gold, weight: 900, op: aw});
  for (let i = 0; i < 12; i++) { const hot = i === 11 ? ease(P(t, K.away + 1.2, .5)) : 0; s += G(R(0, 0, 60, 60, {fill: hot > 0 ? C.block : '#2B3447', rx: 8}) + T(30, 40, String(i + 1), {font: 'anton', size: 26, fill: C.cream, anchor: 'middle'}), {x: 200 + i * 70, y: 620, op: aw}); }
  s += T(1060, 660, '← due', {size: 22, fill: C.block, weight: 900, op: ease(P(t, K.away + 1.6, .5))});
  // exit timeline for #5
  const ex = ease(P(t, K.thirty, .5));
  s += T(200, 780, 'THE EXIT CLOCK', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ex});
  s += R(200, 820, 1000, 8, {fill: '#2B3447', rx: 4, op: ex});
  [[0, 'notice', K.thirty], [150, '30 days · due', K.thirty + .4], [450, '+90', K.ninety], [600, '+90', K.ninety + .3], [1000, 'sell · refinance · or hand back the keys', K.ninety + .8]].forEach(([x, lab, ts]) => { const e = ease(P(t, ts, .4)); s += `<circle cx="${200 + x}" cy="824" r="${12 * e}" fill="${C.gold}"/>` + T(200 + x, 870, lab, {size: 18, fill: C.cream, anchor: x === 1000 ? 'end' : 'middle', weight: 800, op: e}); });
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.c1, K.fits - .3, 'Sources: 24 CFR 206.27 (property charges, occupancy, 12 months), 206.55 (non-borrowing spouse); HUD “Inheriting a Home…” (30 days, 90-day extensions)');

// ================= CLOSE =================
scene(K.fits - .2, K.subscribe - .2, (lt, t) => {
  let s = tableBg();
  const pk = ease(P(t, K.fits, .5));
  s += kicker(200, 130, 'Who it fits', pk);
  s += shadow(1480, 800, 240, 16, .45 * pk);
  s += G(house('$500,000', pk, {slice: .4, id: 2}), {x: 1350, y: 480, s: 1.1});
  [['staying put for years', K.fit1], ['house-rich, cash-short', K.fit2], ['taxes and insurance covered', K.fit3], ['nobody counting on the equity', K.fit4]].forEach(([tx, ts], i) => {
    const e = ease(P(t, ts, .45));
    s += G(`<path d="M-20 0 L-6 14 L22 -18" stroke="#7CD9A5" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, {x: 230, y: 250 + i * 90, op: e});
    s += T(290, 262 + i * 90, tx, {size: 38, fill: C.cream, weight: 800, op: e});
  });
  s += G(pill(0, 0, 'for anyone else: the big number on page twelve comes last', {size: 28, fill: C.block, ink: C.cream}), {x: 200, y: 660, op: ease(P(t, K.anyone, .5))});
  s += listAt(t, null, [[K.readit, 'Read the factor, the fees and the clock before the counseling session'], [K.fiduciary, 'A fee-only fiduciary or the HUD-approved counselor can run them in your numbers']], {y: 760, size: 28, gap: 70, numbered: false});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR20, (lt, t) => {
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
hero(K.v535, K.contract - .3, {cx: 640, cy: 760, s1: 1.05, r: 600});
hero(K.pl200, K.at65 - .3, {cx: 1100, cy: 520, s1: 1.04, r: 560});
hero(K.v101b, K.s3 - .3, {cx: 1240, cy: 860, s1: 1.04, r: 560});
chapters([['The factor', K.s1], ['The fees', K.s2], ['The clock', K.s3], ['What makes it due', K.s4]], K.contract, K.fits - .3,
  {hide: [[K.notlend, K.check1], [K.limit, K.s3], [K.nopay, K.check3], [K.c1, K.fits]]});
window.SWELLS = [K.v535, K.pl200, K.v101b, K.y20, K.tagline];
window.DIP = [K.v535, K.v535 + 4.0];
