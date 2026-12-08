// Episode 21 — Pension or Lump Sum: $2,400 a month vs $400,000, and the age the money runs out. Run the Number.
// Times from K (ep21/cues.js). Worlds: a kitchen table with the election envelope and two offer cards; the drawdown
// curves against age; survival bars from the SSA life table; the IRS rate card and the see-saw; three "cash doesn't buy" cards.
const kt = c => typeof c === 'number' ? c : K[c];
function S21(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }

// ---------------- props ----------------
function tableBg() {
  let s = wallBg('#07111F');
  s += glow(960, 700, 1300, '#FFD27A', .10, {squash: .3});
  s += R(0, 700, 1920, 380, {fill: '#3A2A1E'}) + R(0, 700, 1920, 6, {fill: '#5A4330'});
  for (let i = 0; i < 9; i++) s += R(0, 720 + i * 40, 1920, 1.5, {fill: '#2C2016', op: .6});
  return s;
}
// offer card 440x230: big figure, sub line, tag
function offer(fig, sub, tag, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 440, 230, {fill: o.hot ? C.gold : '#1B2A48', rx: 16, stroke: o.hot ? C.gold : '#2E4062', sw: 4});
  s += T(24, 44, tag, {size: 16, ls: 4, fill: o.hot ? C.navy : C.gold, weight: 900});
  s += T(24, 130, fig, {font: 'anton', size: 84, fill: o.hot ? C.navy : C.cream});
  s += T(24, 184, sub, {size: 24, fill: o.hot ? C.navy : C.cream, weight: 800});
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), r: o.r, op: e});
}
// envelope 520x300 with a letter poking out (k opens it)
function envelope(k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 60, 520, 240, {fill: '#DCE8F5', rx: 8, stroke: '#9FB0D0', sw: 3});
  s += R(30, 60 - 50 * e, 460, 120, {fill: C.cream, rx: 4});
  for (let i = 0; i < 4; i++) s += R(60, 80 - 50 * e + i * 22, 300 * [1, .8, .9, .6][i], 6, {fill: '#C9CDD3', rx: 3});
  s += `<path d="M0 60 L260 200 L520 60" stroke="#9FB0D0" stroke-width="3" fill="#DCE8F5"/>`;
  s += T(260, 250, 'PENSION BENEFIT ELECTION', {size: 16, ls: 4, fill: C.navy, anchor: 'middle', weight: 900});
  return G(s, {x: o.x, y: o.y, r: o.r, op: e});
}
// drawdown chart: 1000x460, x = age 65..95, y = balance 0..450k; curves for rates, each drawn to kr
function drawdown(curves, o = {}) {
  const W0 = 1000, H0 = 460, a0 = 65, a1 = 95, ymax = 450000;
  const X = a => ((a - a0) / (a1 - a0)) * W0, Y = v => -(v / ymax) * H0;
  let s = R(0, -H0, W0, H0, {fill: '#0E1A33', rx: 10, op: .6});
  for (const v of [100000, 200000, 300000, 400000]) s += R(0, Y(v), W0, 1.5, {fill: '#2E4062'}) + T(-14, Y(v) + 8, '$' + v / 1000 + 'k', {size: 16, fill: '#9FB0D0', anchor: 'end', weight: 800});
  for (let a = 65; a <= 95; a += 5) s += R(X(a), -H0, 1.5, H0, {fill: '#2E4062', op: .6}) + T(X(a), 30, 'age ' + a, {size: 16, fill: '#9FB0D0', anchor: 'middle', weight: 800});
  const bal = (r, yrs) => { const m = r / 12, n = yrs * 12; return 400000 * Math.pow(1 + m, n) - 2400 * (Math.pow(1 + m, n) - 1) / m; };
  curves.forEach(([r, k, col, lab, endAge]) => {
    const e = ease(k); if (e <= 0) return;
    const yrsEnd = Math.min(30, endAge - 65) * e; const n = Math.max(2, Math.round(60 * e)); let d = '';
    for (let i = 0; i <= n; i++) { const y = yrsEnd * i / n; const b = Math.max(0, bal(r, y)); d += (i ? 'L' : 'M') + X(65 + y).toFixed(1) + ' ' + Y(b).toFixed(1) + ' '; }
    s += `<path d="${d}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    if (e >= 1 && lab) s += `<circle cx="${X(endAge)}" cy="${Y(0)}" r="11" fill="${col}"/>` + T(X(endAge), Y(0) - 22, lab, {font: 'anton', size: 26, fill: col, anchor: 'middle'});
  });
  if (o.drawLabel) s += T(14, -H0 + 34, '$400,000 · drawing $2,400 a month', {size: 18, ls: 2, fill: C.gold, weight: 900, op: ease(o.drawLabel)});
  return s;
}
// survival bar 520 wide: label, pct, k
function survBar(label, pct, k, col, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = T(0, -14, label, {size: 18, ls: 2, fill: C.cream, weight: 900});
  s += R(0, 0, 520, 46, {fill: '#2B3447', rx: 8}) + R(0, 0, 520 * pct / 100 * e, 46, {fill: col, rx: 8});
  s += T(532, 34, Math.round(pct * e) + '%', {font: 'anton', size: 40, fill: col});
  return G(s, {x: o.x, y: o.y, s: o.s, op: e});
}
// IRS rate card 520x250
function rateCard(k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 520, 250, {fill: C.cream, rx: 8}) + R(0, 0, 520, 46, {fill: C.navy, rx: 8}) + R(0, 32, 520, 14, {fill: C.navy});
  s += T(20, 31, 'IRS §417(e) SEGMENT RATES · OCT 2026', {size: 14, ls: 2, fill: C.gold, weight: 900});
  [['First segment · years 1–5', '5.21%'], ['Second segment · years 6–20', '6.13%'], ['Third segment · after 20', '6.85%']].forEach(([l, v], i) => {
    s += T(24, 96 + i * 54, l, {size: 20, fill: C.ink, weight: 800}) + T(496, 98 + i * 54, v, {font: 'anton', size: 34, fill: C.ink, anchor: 'end'});
  });
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), r: o.r, op: e});
}
// see-saw: rates up / lump sum down, tilt k 0..1
function seesaw(k, o = {}) {
  if (k <= 0) return ''; const e = ease(k); const ang = -14 * e;
  let s = `<path d="M240 120 L270 170 L210 170 Z" fill="#2E4062"/>`;
  s += G(R(0, 0, 480, 14, {fill: C.gold, rx: 7}) + G(R(0, 0, 150, 70, {fill: '#1B2A48', rx: 10}) + T(75, 30, 'RATES', {size: 16, ls: 3, fill: C.gold, anchor: 'middle', weight: 900}) + T(75, 58, '↑', {font: 'anton', size: 30, fill: C.cream, anchor: 'middle'}), {x: 330, y: -70}) + G(R(0, 0, 150, 70, {fill: '#1B2A48', rx: 10}) + T(75, 30, 'LUMP SUM', {size: 16, ls: 3, fill: C.gold, anchor: 'middle', weight: 900}) + T(75, 58, '↓', {font: 'anton', size: 30, fill: C.block, anchor: 'middle'}), {x: 0, y: -70}), {x: 0, y: 113, r: ang});
  return G(s, {x: o.x, y: o.y, op: e});
}
// required-return ladder: three rungs
function ladder(k1, k2, k3, o = {}) {
  let s = '';
  [['LIVE TO 85', '3.9%', k1, '#7CD9A5'], ['LIVE TO 90', '5.3%', k2, C.gold], ['LIVE TO 95', '6.0%', k3, C.block]].forEach(([l, v, k, col], i) => {
    const e = ease(k); if (e <= 0) return;
    s += G(R(0, 0, 440, 78, {fill: '#1B2A48', rx: 12}) + T(20, 50, l, {size: 22, ls: 3, fill: C.cream, weight: 900}) + T(420, 56, v, {font: 'anton', size: 48, fill: col, anchor: 'end'}), {x: 0, y: i * 96 + 20 * (1 - e), op: e});
  });
  s += T(0, 300, 'a year, every year · no fees · no bad decade', {size: 20, fill: '#9FB0D0', weight: 800, op: ease(o.kn || 0)});
  return G(s, {x: o.x, y: o.y});
}
// thing card 440x250
function thing(n, title, lines, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 440, 250, {fill: '#1B2A48', rx: 16, stroke: '#2E4062', sw: 4});
  s += `<circle cx="44" cy="48" r="28" fill="${C.gold}"/>` + T(44, 60, String(n), {font: 'anton', size: 36, fill: C.navy, anchor: 'middle'});
  s += T(90, 58, title, {size: 20, ls: 2, fill: C.gold, weight: 900});
  lines.forEach((l, i) => s += T(24, 120 + i * 34, l, {size: 22, fill: C.cream, weight: 800}));
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), s: lerp(.92, 1, e) * (o.s || 1), op: e});
}

// ================= COLD OPEN =================
scene(0, K.decision - .2, (lt, t) => {
  let s = tableBg() + glow(960, 480, 1000, '#FFD27A', .12, {squash: .7});
  s += envelope(ease(P(t, K.open, .7)), {x: 1300, y: 420, r: 3});
  s += offer('$2,400', 'a month · for life', 'THE PENSION', P(t, K.open, .6), {x: 200, y: 220});
  s += T(690, 350, 'or', {font: 'anton', size: 60, fill: C.cream, op: ease(P(t, K.or400, .4))});
  s += offer('$400,000', 'today · one time', 'THE LUMP SUM', P(t, K.or400, .6), {x: 780, y: 220, hot: true});
  // drain gauge
  const dk = ease(P(t, K.draw, .5));
  s += T(200, 540, 'DRAW $2,400 A MONTH · 4%', {size: 22, ls: 5, fill: C.gold, weight: 900, op: dk});
  const dr = ease(P(t, K.draw + .6, 2.2));
  s += R(200, 560, 1020, 54, {fill: '#2B3447', rx: 10, op: dk}) + R(200, 560, 1020 * (1 - dr), 54, {fill: C.gold, rx: 10, op: dk});
  s += T(200, 650, 'AGE 65', {size: 20, ls: 4, fill: C.cream, weight: 900, op: dk}) + T(1220, 650, 'AGE 85', {size: 20, ls: 4, fill: C.block, anchor: 'end', weight: 900, op: ease(P(t, K.zero85, .4))});
  const z = countTo(t, K.zero85, 85, .8);
  if (z > 0) s += T(200, 860, 'EMPTY AT ' + Math.round(z), {font: 'anton', size: 150, fill: C.block, op: P(t, K.zero85, .2)});
  s += survBar('MEN · STILL ALIVE AT 85', 42, P(t, K.men42, .9), '#7CD9A5', {x: 1180, y: 790, s: .85});
  s += survBar('WOMEN · STILL ALIVE AT 85', 54, P(t, K.women54, .9), '#7CD9A5', {x: 1180, y: 900, s: .85});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.draw, K.decision - .3, 'Computed: $400,000 drawn at $2,400/mo, 4%/yr compounded monthly; survival from the SSA 2022 period life table (2025 Trustees Report). Example offer.');

// ================= PREMISE =================
S21('decision', 's1', (lt, t) => {
  let s = kicker(200, 170, 'One envelope · two numbers · a deadline', ease(P(t, K.envelope, .4)));
  const tok = (x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };
  s += tok(200, K.p1, 'THE FLOOR', 'what the lump sum is worth');
  s += tok(700, K.p2, 'THE CROSS', 'the age the two choices meet');
  s += tok(1200, K.p3, 'THE THREE', 'what the cash doesn’t buy');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.premise, .4)) * (1 - ease(P(t, K.premise + 5, .5)))});
  return s;
});

// ================= 1 · THE NUMBER =================
S21('s1', 'example', (lt, t) => sectionCard(t, K.s1, 'One', ['The number']));
scene(K.example - .2, K.check1 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(700, 520, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'A worker retiring at 65', ease(P(t, K.example, .4)) * (1 - ease(P(t, K.earns, .4))));
  const off = 1 - ease(P(t, K.earns, .5));
  s += offer('$2,400', '$28,800 a year · nothing after', 'SINGLE-LIFE PENSION', P(t, K.offer1, .6) * off, {x: 200, y: 200});
  s += offer('$400,000', 'rolled into an IRA', 'LUMP SUM', P(t, K.offer2, .6) * off, {x: 700, y: 200, hot: true});
  // payback
  const pb = ease(P(t, K.sounds, .5)) * off;
  s += T(1240, 240, 'PAYBACK', {size: 18, ls: 4, fill: C.gold, weight: 900, op: pb});
  s += T(1240, 300, '$400,000 ÷ $28,800', {font: 'anton', size: 40, fill: C.cream, op: pb});
  s += T(1240, 380, '= 13.9 years', {font: 'anton', size: 48, fill: C.gold, op: ease(P(t, K.v139, .4)) * off});
  const a79 = countTo(t, K.age79, 79, .6);
  if (a79 > 0) s += T(1240, 500, 'AGE ' + Math.round(a79), {font: 'anton', size: 90, fill: C.cream, op: P(t, K.age79, .2) * off});
  s += T(1240, 550, 'before any interest at all', {size: 22, fill: '#9FB0D0', weight: 800, op: ease(P(t, K.livepast, .5)) * off});
  // drawdown chart
  const ek = ease(P(t, K.earns, .5));
  s += kicker(200, 130, 'How long does $400,000 last?', ek * (1 - ease(P(t, K.otherside, .4))));
  s += G(drawdown([[.03, P(t, K.r3, 1.6), '#9FB0D0', '83', 83], [.04, P(t, K.r4, 1.6), C.gold, '85', 85.3], [.05, P(t, K.r5, 1.6), '#7CD9A5', '89', 88.8], [.06, P(t, K.r6, 1.8), C.block, '95', 94.9]], {drawLabel: P(t, K.question, .5)}), {x: 300, y: 700, op: ek * (1 - ease(P(t, K.otherside, .4)))});
  [['3%', K.r3, '#9FB0D0'], ['4%', K.r4, C.gold], ['5%', K.r5, '#7CD9A5'], ['6%', K.r6, C.block]].forEach(([l, ts, col], i) => s += G(pill(0, 0, l + ' a year', {size: 22, fill: col, ink: C.navy}), {x: 1380, y: 300 + i * 70, op: ease(P(t, ts, .4)) * ek * (1 - ease(P(t, K.otherside, .4)))}));
  // survival
  const sv = ease(P(t, K.otherside, .5));
  s += kicker(200, 130, 'The other side · the SSA life table', sv);
  s += T(200, 190, 'of 100,000 born · still alive, from age 65', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.ssa, .5))});
  s += survBar('MEN · REACH 85', 42, P(t, K.m42, 1.0), '#7CD9A5', {x: 200, y: 280});
  s += survBar('WOMEN · REACH 85', 54, P(t, K.f54, 1.0), '#7CD9A5', {x: 200, y: 400});
  s += survBar('MEN · REACH 90', 21, P(t, K.ninety, 1.0), C.gold, {x: 200, y: 520});
  s += survBar('WOMEN · REACH 90', 32, P(t, K.ninety + .5, 1.0), C.gold, {x: 200, y: 640});
  s += G(pill(0, 0, 'at 4%, the cash fails before death for about half the room', {size: 26, fill: C.block, ink: C.cream}), {x: 200, y: 780, op: ease(P(t, K.half, .5))});
  s += T(200, 880, 'the pension doesn’t fail · it just stops when you do', {size: 28, fill: C.gold, weight: 900, op: ease(P(t, K.stops, .5))});
  s += G(R(0, 0, 560, 400, {fill: '#1B2A48', rx: 16}) + T(30, 50, 'SSA 2022 PERIOD LIFE TABLE', {size: 16, ls: 4, fill: C.gold, weight: 900}) + T(30, 120, 'men alive at 65', {size: 22, fill: C.cream, weight: 800}) + T(530, 124, '77,402', {font: 'anton', size: 34, fill: C.cream, anchor: 'end'}) + T(30, 180, 'men alive at 85', {size: 22, fill: C.cream, weight: 800}) + T(530, 184, '32,340', {font: 'anton', size: 34, fill: '#7CD9A5', anchor: 'end'}) + T(30, 260, 'women alive at 65', {size: 22, fill: C.cream, weight: 800}) + T(530, 264, '86,231', {font: 'anton', size: 34, fill: C.cream, anchor: 'end'}) + T(30, 320, 'women alive at 85', {size: 22, fill: C.cream, weight: 800}) + T(530, 324, '46,683', {font: 'anton', size: 34, fill: '#7CD9A5', anchor: 'end'}), {x: 1160, y: 250, op: ease(P(t, K.ssa, .6))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.offer1, K.check1 - .3, 'Computed: $400,000 at $2,400/mo, flat 3–6% compounded monthly, no fees. Survival: SSA 2022 period life table, 2025 Trustees Report. Example offer.');
S21('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  s += listAt(t, null, [[K.check1 + .3, 'Lump sum ÷ annual pension = years to break even'], [K.addage, 'Add it to your age · that is the first number'], [K.addage + 1.4, 'Ours: $400,000 ÷ $28,800 = 13.9 → age 79']], {y: 300, size: 32, gap: 130, numbered: true});
  return s;
});

// ================= 2 · THE FLOOR =================
S21('s2', 'nobody', (lt, t) => sectionCard(t, K.s2, 'Two', ['What the lump sum', 'is really worth']));
scene(K.nobody - .2, K.check2 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(900, 500, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'The line almost nobody reads', ease(P(t, K.nobody, .4)));
  s += T(200, 190, 'the plan didn’t pick $400,000 · federal law sets a floor', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.floor, .5))});
  s += T(200, 230, 'present value of the pension · IRS interest rates (monthly) · IRS mortality table (yearly)', {size: 20, fill: '#9FB0D0', weight: 800, op: ease(P(t, K.irsrates, .5))});
  s += shadow(460, 580, 280, 16, .45 * ease(P(t, K.oct26, .5)));
  s += rateCard(P(t, K.oct26, .6), {x: 200, y: 300, r: -1.5});
  s += seesaw(P(t, K.ratesup, 1.0), {x: 880, y: 320});
  s += T(880, 560, 'higher rate → less cash needed today for the same stream', {size: 20, fill: C.cream, weight: 800, op: ease(P(t, K.ratesup + .8, .5))});
  s += G(pill(0, 0, 'rates have been rising · this year’s lump sums are smaller', {size: 22, fill: C.block, ink: C.cream}), {x: 880, y: 590, op: ease(P(t, K.rising, .5))});
  // the other way: ladder
  s += kicker(200, 650, 'What the cash must earn', ease(P(t, K.otherway, .4)));
  s += ladder(P(t, K.l85, .6), P(t, K.l90, .6), P(t, K.l95, .6), {x: 200, y: 680, kn: P(t, K.nofees, .5)});
  // PBGC card
  const pk = ease(P(t, K.fairness, .5));
  s += G(R(0, 0, 560, 300, {fill: '#13331F', rx: 16}) + T(30, 50, 'IF THE PLAN FAILS · PBGC', {size: 16, ls: 4, fill: '#7CD9A5', weight: 900}) + T(30, 110, '2027 maximum guarantee at 65', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.pbgc, .5))}) + T(30, 180, fm(countTo(t, K.v8113, 8113.64, 1.0)) + ' / mo', {font: 'anton', size: 56, fill: '#7CD9A5', op: ease(P(t, K.v8113, .3))}) + T(30, 240, 'our $2,400 is well inside it', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.inside, .5))}) + T(30, 276, 'government, church and multiemployer plans differ', {size: 18, fill: '#9FB0D0', weight: 800, op: ease(P(t, K.govt, .5))}), {x: 880, y: 660, op: pk});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.oct26, K.check2 - .3, 'Sources: IRS Notice 2026-70 (Oct 2026 §417(e) segment rates); 26 CFR 1.417(e)-1; PBGC 2027 maximum guarantee table. Required return computed.');
S21('check2', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check2, .4)));
  s += listAt(t, null, [[K.check2 + .3, 'Ask for the interest rate and mortality table behind your lump sum, in writing'], [K.nextyear, 'Ask what the lump sum would be next year'], [K.nextyear + 1.6, 'A start date near January can move it by thousands']], {y: 300, size: 30, gap: 130, numbered: true});
  return s;
});

// ================= 3 · THE THREE THINGS =================
S21('s3', 'c1', (lt, t) => sectionCard(t, K.s3, 'Three', ['What the cash', 'doesn’t buy']));
scene(K.c1 - .2, K.crossover - .2, (lt, t) => {
  let s = tableBg() + glow(960, 480, 1100, '#FFD27A', .10, {squash: .6});
  s += kicker(200, 130, 'Three things the pension pays for', ease(P(t, K.c1, .4)));
  s += thing(1, 'LONGEVITY INSURANCE', ['pays for a life you', 'can’t predict · pays most', 'to those who live longest'], P(t, K.c1, .6), {x: 200, y: 190, s: .85});
  s += thing(2, 'THE SURVIVOR', ['joint-and-50%: $2,400', 'becomes about $2,160', 'half keeps coming'], P(t, K.c2, .6), {x: 640, y: 190, s: .85});
  s += T(640, 430, 'the lump sum has no survivor option · only a balance', {size: 20, fill: C.block, weight: 900, op: ease(P(t, K.nosurv, .5))});
  s += thing(3, 'DISCIPLINE', ['can’t be spent on a roof,', 'a wedding, or a bad year', 'a withdrawal compounds'], P(t, K.c3, .6), {x: 1080, y: 190, s: .85});
  // the raise
  const rk = ease(P(t, K.raise, .5));
  s += kicker(200, 500, 'And the one thing the pension doesn’t buy', rk);
  s += G(R(0, 0, 700, 170, {fill: '#1B2A48', rx: 16}) + T(30, 50, 'NO COST-OF-LIVING ADJUSTMENT · MOST PRIVATE PENSIONS', {size: 15, ls: 3, fill: C.gold, weight: 900}) + T(30, 120, '$2,400', {font: 'anton', size: 60, fill: C.cream}) + T(260, 120, '→', {font: 'anton', size: 50, fill: C.cream}) + T(330, 120, fm(lerp(2400, 1330, ease(P(t, K.v1330, 1.0)))), {font: 'anton', size: 60, fill: C.block}) + T(30, 155, 'in 20 years at 3% inflation · today’s dollars', {size: 18, fill: '#9FB0D0', weight: 800}), {x: 200, y: 530, op: ease(P(t, K.nocola, .5))});
  s += T(940, 620, 'the lump sum, invested, can keep up · the pension never will', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.neverwill, .5))});
  // who it fits
  const fl = ease(P(t, K.fitslump, .5)), fp = ease(P(t, K.fitspension, .5));
  s += G(R(0, 0, 700, 200, {fill: '#3A2A1E', rx: 16}) + T(24, 44, 'THE LUMP SUM FITS', {size: 16, ls: 4, fill: C.gold, weight: 900}) + T(24, 90, 'other guaranteed income covers the bills', {size: 20, fill: C.cream, weight: 800}) + T(24, 124, 'poor health · an underfunded plan', {size: 20, fill: C.cream, weight: 800}) + T(24, 158, 'a spouse better served by an inherited IRA', {size: 20, fill: C.cream, weight: 800}), {x: 200, y: 740, op: fl});
  s += G(R(0, 0, 700, 200, {fill: '#13331F', rx: 16}) + T(24, 44, 'THE PENSION FITS', {size: 16, ls: 4, fill: '#7CD9A5', weight: 900}) + T(24, 90, 'anyone whose bills depend on it', {size: 20, fill: C.cream, weight: 800}) + T(24, 124, 'anyone who’d rather not manage $400,000', {size: 20, fill: C.cream, weight: 800}) + T(24, 158, 'through a bad decade', {size: 20, fill: C.cream, weight: 800}), {x: 940, y: 740, op: fp});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.c1, K.crossover - .3, 'Joint-and-50% at ~90% is a typical plan example. Inflation: $2,400 ÷ 1.03^20. PBGC benefits carry no COLA (PBGC FAQ).');

// ================= CLOSE =================
scene(K.crossover - .2, K.subscribe - .2, (lt, t) => {
  let s = tableBg();
  const pk = ease(P(t, K.crossover, .5));
  s += kicker(200, 130, 'The number to take to the table', pk);
  s += envelope(pk, {x: 1300, y: 420, r: 3});
  s += T(200, 260, 'the cross-over age', {size: 34, fill: C.cream, weight: 800, op: pk});
  const v = countTo(t, K.ours85, 85, .8);
  if (v > 0) s += T(200, 480, Math.round(v).toString(), {font: 'anton', size: 220, fill: C.gold, op: P(t, K.ours85, .2)});
  s += T(206, 540, 'AT 4% · OUR EXAMPLE', {size: 26, ls: 5, fill: C.cream, weight: 900, op: ease(P(t, K.ours85 + .8, .5))});
  s += listAt(t, null, [[K.fiduciary, 'A fee-only fiduciary runs yours:'], [K.fiduciary + .15, 'your plan’s lump sum, your rates, both your ages']], {y: 640, size: 28, gap: 44, numbered: false});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR21, (lt, t) => {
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
hero(K.zero85, K.men42 - .3, {cx: 700, cy: 800, s1: 1.05, r: 600});
hero(K.age79, K.earns - .3, {cx: 1460, cy: 460, s1: 1.04, r: 500});
hero(K.ours85, K.fiduciary - .3, {cx: 500, cy: 440, s1: 1.04, r: 560});
chapters([['The number', K.s1], ['The floor', K.s2], ['The three things', K.s3]], K.decision, K.crossover - .3,
  {hide: [[K.example, K.check1], [K.nobody, K.check2], [K.c1, K.crossover]]});
window.SWELLS = [K.zero85, K.age79, K.r4, K.v8113, K.ours85, K.tagline];
window.DIP = [K.zero85, K.zero85 + 4.0];
